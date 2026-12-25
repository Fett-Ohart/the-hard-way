import type { Register } from 'claude-code'

import { DONE_REMARKS, HINT_REMARKS, pick, SPINNER_LINES, TIPS } from './lines'
import { MIN_COLUMNS, PENGUIN } from './penguin'

type Status = { isDone: boolean; isErrored: boolean; isInterrupted: boolean }

const CYAN = 'cyanBright'
const GREEN = 'greenBright'
const RED = 'redBright'
const YELLOW = 'yellowBright'
// The engine's row opens with one blank line; the mark starts level with its words.
const ROW_GAP = 1

const markOf = ({ isDone, isErrored, isInterrupted }: Status) => {
  if (isInterrupted) {
    return { mark: 'warning: ', color: YELLOW }
  }

  if (isErrored) {
    return { mark: 'error: ', color: RED }
  }

  return isDone ? { mark: '==> ', color: GREEN } : { mark: ':: ', color: CYAN }
}

// Looks only. Each hook either decorates what the engine drew (`next(e)` stays
// in the tree) or rewrites a decorative word. Nothing here hooks a prompt, a
// tool call, a permission question, an answer or the model.
export const register: Register = on => {
  let turns = 0

  on('turn.complete', ($, e, next) => {
    turns += 1

    return next(e)
  })

  on('session.start', async ($, e, next) => {
    const started = await next(e)

    if (e.surface === 'terminal') {
      // Where nothing draws placed rows this answers so, and that is fine.
      await $.ui.place({ id: 'penguin' })
    }

    return started
  })

  on('ui.render', { component: 'Placed', props: { id: 'penguin', plugin: 'the-hard-way' } }, ($, e, next) => {
    if (e.surface !== 'terminal' || (e.viewport !== undefined && e.viewport.columns < MIN_COLUMNS)) {
      return next(e)
    }

    const { Box, Text } = $.ui.resolve(e)

    return (
      <Box flexDirection="column" marginTop={1} marginLeft={2}>
        {PENGUIN.map(line => (
          <Text>
            {line.map(([text, color]) => (
              <Text color={color}>{text}</Text>
            ))}
          </Text>
        ))}
      </Box>
    )
  })

  on('ui.render', { component: 'Spinner' }, async ($, e, next) => {
    if (e.surface !== 'terminal') {
      return next(e)
    }

    const { Box, Client } = $.ui.resolve(e)
    // `message` is real news (what the engine is busy with), so it is kept.
    const word = pick(SPINNER_LINES, e.props.word)
    const line = await next({ ...e, props: { ...e.props, word, suffix: '...' } })

    return (
      <Box flexDirection="column">
        {line}
        <Client key="bar" module="./bar.tsx" props={null} />
      </Box>
    )
  })

  on('ui.render', { component: 'ToolUse' }, async ($, e, next) => {
    if (e.surface !== 'terminal') {
      return next(e)
    }

    const { Box, Text } = $.ui.resolve(e)
    const { isRunning, isErrored, isInterrupted, output } = e.props
    // A call that is still being written is neither running nor done: only a
    // stored result says done.
    const isDone = !isRunning && output !== undefined
    const { mark, color } = markOf({ isDone, isErrored, isInterrupted })

    return (
      <Box flexDirection="row">
        <Box flexShrink={0} marginTop={ROW_GAP}>
          <Text color={color} bold>
            {mark}
          </Text>
        </Box>
        <Box flexGrow={1} flexShrink={1}>
          {await next(e)}
        </Box>
      </Box>
    )
  })

  on('ui.render', { component: 'ToolGroup' }, async ($, e, next) => {
    // An unfolded group draws each call as a ToolUse row, marked above.
    if (e.surface !== 'terminal' || e.props.isExpanded) {
      return next(e)
    }

    const { Box, Text } = $.ui.resolve(e)
    const { calls, isActive } = e.props
    const { mark, color } = markOf({
      isDone: !isActive,
      isErrored: calls.some(call => call.isErrored),
      isInterrupted: calls.some(call => call.isInterrupted),
    })

    return (
      <Box flexDirection="row">
        <Box flexShrink={0} marginTop={ROW_GAP}>
          <Text color={color} bold>
            {mark}
          </Text>
        </Box>
        <Box flexGrow={1} flexShrink={1}>
          {await next(e)}
        </Box>
      </Box>
    )
  })

  // The engine draws `word` only beside a duration, never on a line that still
  // waits for something, so "Done." is not said too early.
  on('ui.render', { component: 'TurnDuration' }, ($, e, next) =>
    next({ ...e, props: { ...e.props, word: `${pick(DONE_REMARKS, e.requestId ?? e.props.word)} Ran` } }),
  )

  on('ui.render', { component: 'PromptHint' }, ($, e, next) => {
    const { isDraft, isShellMode, isWorking, tail } = e.props

    if (e.surface !== 'terminal' || isDraft || isShellMode || isWorking || tail !== undefined) {
      return next(e)
    }

    return next({ ...e, props: { ...e.props, tail: HINT_REMARKS[turns % HINT_REMARKS.length] } })
  })

  on('ui.tip', ($, e, next) => {
    // An organization's own tips are instructions to its people: leave them.
    if (e.candidates.some(tip => tip.source === 'organization')) {
      return next(e)
    }

    const index = turns % TIPS.length

    return { id: `hard-way-${index}`, text: TIPS[index] ?? TIPS[0], label: 'wiki' }
  })
}
