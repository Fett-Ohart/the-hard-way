# The Hard Way

A fan-made parody look for Claude Code in the terminal, by Fett. It makes a session read like a bare, slightly grumpy Arch Linux installer.

```text
/plugin install the-hard-way --marketplace Fett-Ohart/the-hard-way
```

## What it changes

It changes looks only, and only in the terminal:

- **Start-up:** Tux, the Linux penguin, holding up the Arch Linux logo in ASCII, once, as a row in the conversation view. It is left out when the terminal is narrower than 60 columns.
- **Spinner:** installer lines such as `resolving dependencies...`, with a `[####------]` bar under them. The bar slides back and forth because the real progress is unknown. It never shows a percentage. The real time and token count stay.
- **Tool rows:** a mark in front of the normal row: `::` while it runs, `==>` when it is done, `error:` when it failed and `warning:` when it was interrupted. The normal row stays as it is.
- **End of a turn:** a dry remark in front of the real duration.
- **Hint line and tips:** a short remark after the normal hint, and dry tips in place of the built-in ones. When an organization has set tips of its own, all tips are left alone.

## What it does not do

It does not change Claude's answers, your prompts, permission questions, tool calls, tool results, the system prompt or the model. It reads no files, sends nothing over the network, stores nothing and starts no programs. Its hooks only see what Claude Code is about to draw, and use it to choose a mark or a line.

## Hooks it uses

| Hook | Why |
| --- | --- |
| `session.start` | Places the penguin's row |
| `turn.complete` | Counts turns in memory, so that hints and tips take turns |
| `ui.tip` | Gives a dry tip |
| `ui.render` on `Placed` | Draws the penguin |
| `ui.render` on `Spinner` | Changes the spinner's word and adds the bar |
| `ui.render` on `ToolUse` | Puts a mark in front of a tool row |
| `ui.render` on `ToolGroup` | Puts a mark in front of a folded group of tool rows |
| `ui.render` on `TurnDuration` | Adds the remark before the duration |
| `ui.render` on `PromptHint` | Adds the remark after the hint line |

## Turn it off

Run this, then start a new session:

```bash
claude plugin disable the-hard-way
```

## Change the jokes

The words are in `hooks/lines.ts` and the penguin is in `hooks/penguin.ts`. There is no build step and there are no dependencies. Run the tests with `claude plugin test .` in this folder.

## Questions or problems

[Open an issue on GitHub](https://github.com/Fett-Ohart/the-hard-way/issues).

## Credits

- This is a fan-made parody. It is not affiliated with or endorsed by Anthropic or Arch Linux.
- The Arch Linux name and logo are trademarks of their owner.
- Claude and Claude Code are trademarks of Anthropic.
- Tux, the Linux penguin, was created by Larry Ewing with The GIMP.
- The code is under the MIT license. See `LICENSE`.
