# Changelog

## 2026-12-30

**Paw Console can start a Claude command of your own.**

- New: `paw-console --use my-claude` makes Paw Console start that command instead of `claude`. It can be a script or an alias from `~/.bashrc`, and it is remembered on that computer. `--use claude` goes back.
- The installer takes `--use` too, so updating and choosing can be one step.

## 2026-12-29

**Paw Console runs on SteamOS.**

- New: on SteamOS and other KDE systems without `apt`, the window opens in Konsole, which is already there: Claude Code on the left, a terminal beside it, a second tab and the **Show Claude** strip. No password, nothing added to the system.
- Good to know: the taskbar shows Konsole's icon there, not the paw.
- The installer now says so if Claude Code for the terminal isn't on the computer yet.
- On Linux Mint and Ubuntu nothing changes.

## 2026-12-27

**Paw Console can start with Remote Control on.**

- New: set `PAW_REMOTE` to a name when you start Paw Console, and you can carry on with that conversation in the Claude app. Without it, everything stays as it was.

## 2026-12-26

**Paw Console can show Claude a terminal.**

- New: a strip above the terminal with a **Show Claude** button for each terminal. Press it and Claude can read that one terminal. It is off until you press it, Claude can't type there, and an eye shows while it is on.
- New tabs and split terminals get a button too.
- `--remove` also takes the new settings back out of the black Tilix profile.
- Good to know: Tilix no longer warns you when you close one of these terminals while something is still running in it.

To update, close Paw Console, get the newest files and run `bash the-hard-way/window/install.sh` again.

## 2026-12-25

**The first version.**

- The Hard Way 0.1.0: the penguin, the installer lines and the dry remarks for Claude Code.
- Paw Console for Linux Mint and Ubuntu: one window with Claude Code, a terminal beside it and tabs, with its own paw icon. `paw` starts Claude again.
