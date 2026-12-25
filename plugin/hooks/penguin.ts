// The start-up picture: Tux holding up the Arch Linux logo.
// Each line is a list of [text, color] runs. A backslash is written twice.

const CYAN = 'cyanBright'
const WHITE = 'whiteBright'
const YELLOW = 'yellowBright'

export type Run = readonly [text: string, color: string]

/** Below this many columns the picture is left out. */
export const MIN_COLUMNS = 60

export const PENGUIN: readonly (readonly Run[])[] = [
  [['          /\\', CYAN]],
  [['         /  \\', CYAN]],
  [['        /    \\', CYAN]],
  [['       /\\     \\', CYAN]],
  [['      /        \\', CYAN]],
  [['     /    __    \\', CYAN]],
  [['    /    |  |   _\\', CYAN]],
  [['   /   __|  |__   \\', CYAN]],
  [['  /_-\'\'        \'\'-_\\ (tm)', CYAN]],
  [[' _                  _', WHITE]],
  [['\\ \\     .-""-.     / /', WHITE]],
  [[' \\ \\   / _  _ \\   / /', WHITE]],
  [['  \\ \\ | (o)(o) | / /', WHITE]],
  [['   \\ \\|  ', WHITE], ['\\__/', YELLOW], ['  |/ /', WHITE]],
  [['    \\  \\  ', WHITE], ['\\/', YELLOW], ['  /  /', WHITE]],
  [['     |  `-..-\'  |', WHITE]],
  [['     | /      \\ |', WHITE]],
  [['     ||        ||', WHITE]],
  [['     | \\      / |', WHITE]],
  [['    __', YELLOW], ['\\ `-..-\' /', WHITE], ['__', YELLOW]],
  [['   /   `-.__.-\'   \\', YELLOW]],
  [['   \\_____)  (_____/', YELLOW]],
]
