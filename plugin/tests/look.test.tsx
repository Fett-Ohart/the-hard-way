import { expect, test } from 'claude-code/testing'

import { frame } from '../hooks/bar'
import { DONE_REMARKS, HINT_REMARKS, SPINNER_LINES, TIPS } from '../hooks/lines'
import { PENGUIN } from '../hooks/penguin'

const PLUGIN = 'the-hard-way'
const CALL = { tool_use_id: 't1', tool: 'Bash', input: { command: 'ls -la' } }
const SPINNER = { word: 'Baking', message: null, suffix: '…', mode: 'thinking' } as const
const HINT = { isDraft: false, isWorking: false, hint: '? for shortcuts' }

test('a tool row gets the mark of its state and keeps the engine row', async ($, on) => {
  // Stands for the engine: draws the call it was handed.
  on('ui.render', { component: 'ToolUse' }, ($, e) => {
    const { Text } = $.ui.resolve(e)

    return <Text>{`engine ${e.props.tool} ${JSON.stringify(e.props.input)}`}</Text>
  })

  const done = { isRunning: false, isErrored: false, isInterrupted: false }
  const states = [
    { state: { ...done, isRunning: true }, mark: ':: ', color: 'cyanBright' },
    // Its input is still being written: not running yet, and not done.
    { state: done, mark: ':: ', color: 'cyanBright' },
    { state: { ...done, output: { stdout: 'x' } }, mark: '==> ', color: 'greenBright' },
    { state: { ...done, isErrored: true }, mark: 'error: ', color: 'redBright' },
    { state: { ...done, isErrored: true, isInterrupted: true }, mark: 'warning: ', color: 'yellowBright' },
  ]

  for (const { state, mark, color } of states) {
    const ui = await $.ui.mount({ plugin: PLUGIN, surface: 'terminal', component: 'ToolUse', props: { ...CALL, ...state } })
    const texts = await ui.findAll({ type: 'Text' })

    expect(texts.map(text => text.text)).toEqual([mark, 'engine Bash {"command":"ls -la"}'])
    expect(texts[0]?.props.color).toBe(color)
    await ui.unmount()
  }
})

test('a folded group is marked, and an unfolded one is left to its rows', async ($, on) => {
  on('ui.render', { component: 'ToolGroup' }, ($, e) => {
    const { Text } = $.ui.resolve(e)

    return <Text>engine group</Text>
  })

  const call = { ...CALL, isRunning: false, isErrored: false, isInterrupted: false }
  const mount = async (props: { isActive: boolean; isExpanded: boolean; isErrored?: boolean }) => {
    const { isErrored = false, ...rest } = props
    const ui = await $.ui.mount({
      plugin: PLUGIN,
      surface: 'terminal',
      component: 'ToolGroup',
      props: { calls: [{ ...call, isErrored }], ...rest },
    })
    const texts = (await ui.findAll({ type: 'Text' })).map(text => text.text)
    await ui.unmount()

    return texts
  }

  expect(await mount({ isActive: true, isExpanded: false })).toEqual([':: ', 'engine group'])
  expect(await mount({ isActive: false, isExpanded: false })).toEqual(['==> ', 'engine group'])
  expect(await mount({ isActive: false, isExpanded: false, isErrored: true })).toEqual(['error: ', 'engine group'])
  expect(await mount({ isActive: false, isExpanded: true })).toEqual(['engine group'])
})

test('the spinner says an installer line and keeps a real message', async ($, on) => {
  on('ui.render', { component: 'Spinner' }, ($, e) => {
    const { Text } = $.ui.resolve(e)

    return <Text>{`${e.props.message ?? e.props.word}${e.props.suffix}`}</Text>
  })

  const ui = await $.ui.mount({ plugin: PLUGIN, surface: 'terminal', component: 'Spinner', props: SPINNER })
  const word = (await ui.find({ type: 'Text' }))?.text ?? ''
  expect(SPINNER_LINES.map(line => `${line}...`)).toContain(word)

  const bar = (await ui.find({ type: 'Text', in: 'bar' }))?.text
  expect(bar).toBe('[####------]')
  await ui.advance(250)
  expect((await ui.find({ type: 'Text', in: 'bar' }))?.text).toBe('[-####-----]')
  await ui.setMotionReduced(true)
  expect((await ui.find({ type: 'Text', in: 'bar' }))?.text).toBe('[####------]')
  await ui.unmount()

  const busy = await $.ui.mount({
    plugin: PLUGIN,
    surface: 'terminal',
    component: 'Spinner',
    props: { ...SPINNER, message: 'Compacting conversation' },
  })
  expect((await busy.find({ type: 'Text' }))?.text).toBe('Compacting conversation...')
  await busy.unmount()
})

test('the bar never grows, so it cannot read as progress, and no line has a number', () => {
  for (let step = 0; step < 40; step += 1) {
    expect(frame(step)).toMatch(/^\[-*####-*\]$/)
    expect(frame(step)).toHaveLength(12)
  }

  for (const line of [...SPINNER_LINES, ...DONE_REMARKS, ...HINT_REMARKS, ...TIPS]) {
    expect(line).not.toMatch(/[0-9%]/)
  }
})

test('a turn ends with a remark and its real duration', async ($, on) => {
  on('ui.render', { component: 'TurnDuration' }, ($, e) => {
    const { Text } = $.ui.resolve(e)

    return <Text>{`${e.props.word} for ${e.props.durationMs}`}</Text>
  })

  const ui = await $.ui.mount({
    plugin: PLUGIN,
    surface: 'terminal',
    component: 'TurnDuration',
    props: { word: 'Baked', durationMs: 3000 },
  })
  const text = (await ui.find({ type: 'Text' }))?.text ?? ''
  expect(DONE_REMARKS.map(line => `${line} Ran for 3000`)).toContain(text)
  await ui.unmount()
})

test('the hint line keeps its words and is left alone while typing or working', async ($, on) => {
  on('ui.render', { component: 'PromptHint' }, ($, e) => {
    const { Text } = $.ui.resolve(e)

    return <Text>{`${e.props.hint}|${e.props.tail ?? ''}`}</Text>
  })

  const textOf = async (props: typeof HINT) => {
    const ui = await $.ui.mount({ plugin: PLUGIN, surface: 'terminal', component: 'PromptHint', props })
    const text = (await ui.find({ type: 'Text' }))?.text
    await ui.unmount()

    return text
  }

  expect(await textOf(HINT)).toBe(`? for shortcuts|${HINT_REMARKS[0]}`)
  expect(await textOf({ ...HINT, isDraft: true })).toBe('? for shortcuts|')
  expect(await textOf({ ...HINT, isWorking: true })).toBe('? for shortcuts|')
})

test('tips are dry, but an organization keeps its own', async ($, on) => {
  on('ui.tip', () => ({ id: 'a' }))
  const tip = { id: 'a', priority: 0, sessionsSinceShown: null }

  expect((await $.ui.tip({ candidates: [{ ...tip, source: 'shipped' }] })).text).toBe(TIPS[0])
  expect((await $.ui.tip({ candidates: [{ ...tip, source: 'organization' }] })).id).toBe('a')
})

test('other surfaces draw the engine row untouched', async ($, on) => {
  on('ui.render', { component: 'ToolUse' }, ($, e) => {
    const { Text } = $.ui.resolve(e)

    return <Text>engine</Text>
  })

  const ui = await $.ui.mount({
    plugin: PLUGIN,
    surface: 'desktop',
    component: 'ToolUse',
    props: { ...CALL, isRunning: true, isErrored: false, isInterrupted: false },
  })
  expect((await ui.findAll({ type: 'Text' })).map(text => text.text)).toEqual(['engine'])
  await ui.unmount()
})

test('a terminal session places the penguin once, and other sessions do not', async ($, on) => {
  const placed: string[] = []
  on('session.start', (_, e) => ({ cwd: e.cwd }))
  on('ui.place', (_, e) => {
    placed.push(e.id)

    return { value: { isPlaced: false, reason: 'nothing draws placed rows' } }
  })

  await $.session.start({ cwd: '/', surface: null, isInteractive: false })
  expect(placed).toEqual([])
  // Nothing draws the row here: the session starts all the same.
  expect(await $.session.start({ cwd: '/', surface: 'terminal', isInteractive: true })).toEqual({ cwd: '/' })
  expect(placed).toEqual(['penguin'])
})

test('the penguin draws whole, and not in a narrow terminal or for another mod', async ($, on) => {
  on('ui.render', { component: 'Placed' }, ($, e) => {
    const { Text } = $.ui.resolve(e)

    return <Text>nothing</Text>
  })

  const textOf = async (columns: number, plugin: string) => {
    const ui = await $.ui.mount({
      plugin: PLUGIN,
      surface: 'terminal',
      component: 'Placed',
      props: { id: 'penguin', plugin },
      viewport: { columns, rows: 40 },
    })
    const texts = (await ui.findAll({ type: 'Text' })).map(text => text.text)
    await ui.unmount()

    return texts
  }

  const whole = await textOf(60, PLUGIN)
  expect(PENGUIN).toHaveLength(22)
  for (const line of PENGUIN) {
    expect(whole).toContain(line.map(([text]) => text).join(''))
  }
  expect(whole.join('')).toContain('(tm)')
  expect(await textOf(59, PLUGIN)).toEqual(['nothing'])
  expect(await textOf(100, 'another-mod')).toEqual(['nothing'])
})
