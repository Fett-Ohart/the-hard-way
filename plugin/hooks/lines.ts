// Every joke lives here, so changing the words never touches the drawing code.

export const SPINNER_LINES = [
  'resolving dependencies',
  'looking for conflicting opinions',
  'synchronizing context databases',
  'checking keyring',
  'checking available patience',
  'reading the wiki so you do not have to',
  'rebuilding initramfs for no reason',
  'retrieving packages the slow way',
  'refusing to add a graphical installer',
  'loading install scriptlets',
  'partitioning the problem',
  'mounting /mnt and hoping',
] as const

// Drawn as "<remark> Ran for 12s", with the engine's own real duration.
export const DONE_REMARKS = [
  'Done. This is covered in the wiki.',
  'Done. No reboot required, probably.',
  'Done. You could have done this by hand.',
  'Done. A real user compiles it.',
  'Done. Nothing to do, which took a while.',
] as const

// Drawn dim after the engine's own hint line.
export const HINT_REMARKS = [
  'see the wiki',
  'no installer, only prompt',
  'RTFM, kindly',
  'did you read the news first?',
] as const

export const TIPS = [
  'It is not broken. It is a manual intervention.',
  'Everything you need is in the wiki. So is everything you do not.',
  'Next, Next, Finish is for other people.',
  'Read the output. It was printed for a reason.',
  'If it works, do not mention it. Someone will ask for your config.',
] as const

/** Picks a line by a text, so that one row keeps its line on every redraw. */
export const pick = (lines: readonly string[], seed: string): string => {
  let hash = 0

  for (const char of seed) {
    hash = (hash * 31 + (char.codePointAt(0) ?? 0)) >>> 0
  }

  return lines[hash % lines.length] ?? ''
}
