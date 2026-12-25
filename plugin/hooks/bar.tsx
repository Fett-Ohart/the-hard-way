import type { ClientModule } from 'claude-code'

const CELLS = 10
const BLOCK = 4
const STEPS = (CELLS - BLOCK) * 2

/**
 * One frame of the bar: a block of # that slides to the end and back.
 *
 * It slides, and shows no number, because nobody knows how far along a turn is.
 */
export const frame = (step: number): string => {
  const at = step % STEPS
  const start = at <= CELLS - BLOCK ? at : STEPS - at

  return `[${'-'.repeat(start)}${'#'.repeat(BLOCK)}${'-'.repeat(CELLS - BLOCK - start)}]`
}

const Bar: ClientModule<null, number> = (_, surface) => {
  const { Text } = surface.elements

  if (surface.state === undefined) {
    let step = 0
    surface.setState(0)
    surface.every(250, () => {
      if (surface.isWindowFocused && !surface.isMotionReduced) {
        step += 1
        surface.setState(step)
      }
    })
  }

  return <Text>{frame(surface.isMotionReduced ? 0 : (surface.state ?? 0))}</Text>
}

export default Bar
