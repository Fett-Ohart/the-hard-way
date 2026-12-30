<div align="center">

# The Hard Way

**Claude Code in your terminal, dressed up as a bare Arch Linux installer.**

There is no installer. You are the installer.

![Preview: an ASCII penguin holds up the Arch Linux logo while a bug gets fixed with grumpy package-manager messages](docs/preview.gif)

<sub>A scripted preview of the idea. In real use, Claude Code keeps its own logo, prompt and answers, and the look is added around them.</sub>

</div>

## What you get

- **A penguin.** At the start of a session, on the left, holding up the logo in full ASCII.
- **Installer manners.** Tool calls get package-manager marks: `::` while something runs, `==>` when it is done, `error:` when it is not.
- **Dry remarks** while you wait. This is covered in the wiki.

Only the looks change, and only in the terminal. What Claude says, reads and does stays exactly as it was. The [look's own page](plugin/README.md) lists everything it touches.

## Install the look

You need [Claude Code](https://code.claude.com/docs/en/setup) 2.1.314 or newer. Inside Claude Code, type:

```text
/plugin install the-hard-way --marketplace Fett-Ohart/the-hard-way
```

Start a new `claude` session and enjoy the disapproval. For the full effect, use a terminal with a black background, at least 60 columns wide.

To get rid of it, in your shell:

```bash
claude plugin uninstall the-hard-way@fett-fun
```

## Paw Console: a proper window for it (Linux Mint, Ubuntu and SteamOS)

<img src="window/paw.svg" alt="Paw Console icon: a blue paw on a black tile" width="72">

![Paw Console: Claude Code on the left, a terminal beside it, and tabs along the top](docs/window.png)

<sub>The very first start, when Claude Code asks for its colors. The penguin turns up once that is done.</sub>

One icon that opens a big black window with Claude Code on the left, already wearing The Hard Way, a normal terminal beside it and a second tab. The **+** button adds tabs, and terminals can be dragged by their title bar to snap somewhere else.

```bash
git clone https://github.com/Fett-Ohart/the-hard-way
bash the-hard-way/window/install.sh
```

Then open the menu and type **Paw Console**. The look comes with it, so you don't need the step above. Right-click the icon if you want plain Claude Code. It uses [Tilix](https://gnunn1.github.io/tilix-web/), a free terminal program, and asks for your password once to install it. To remove it, run `bash the-hard-way/window/install.sh --remove`.

**On SteamOS** (Desktop Mode) and other KDE systems without `apt`, the same window opens in Konsole, the terminal that is already there. Nothing is added to the system, no password is needed, and it all sits in your home folder, so a SteamOS update leaves it alone. Paste this into Konsole:

```bash
curl -fsSL https://github.com/Fett-Ohart/the-hard-way/archive/refs/heads/main.tar.gz | tar -xz -C /tmp && bash /tmp/the-hard-way-main/window/install.sh
```

Then look for **Paw Console** in the start menu. The taskbar shows Konsole's icon there instead of the paw. To remove it, paste the same line with ` --remove` at the end. Your own Konsole profiles and settings stay as they are.

It starts the Claude Code you already have, with your own sign-in, and changes nothing in it: the look and the tool for reading a shown terminal are loaded for that window only. If Claude closes, the terminal stays, and `paw` starts it again. It opens in a folder of its own, `paw-console` in your home folder. The first time, Claude Code asks whether you trust that folder, and it remembers your answer. To work somewhere else, start it with `~/.local/share/paw-console/paw-console /path/to/folder`.

Do you start Claude Code with a command of your own, such as a script or an alias with its own settings folder? Tell Paw Console once, and it remembers it on this computer, also after an update:

```bash
~/.local/share/paw-console/paw-console --use my-claude
```

`--use claude` goes back to the normal one. An alias works if it is in your `~/.bashrc`.

Want to carry on from your phone? Start it with Claude Code's Remote Control on: `PAW_REMOTE="My computer" ~/.local/share/paw-console/paw-console`. The conversation then shows up in the Claude app under that name. Without `PAW_REMOTE`, nothing changes. If a Paw Console window is already open, close it first.

### Show Claude a terminal

Something went wrong in the terminal and you don't want to copy and paste it? Press **Show Claude Terminal 1** in the strip above it, and ask Claude what happened.

![The strip with its buttons. A green line with an eye says that Claude can see Terminal 1](docs/eye.png)

- It is off until you press the button. Press **Hide** and it is off again.
- Claude sees one terminal at a time, the one you picked. New tabs and split terminals get a button too. If you have several Paw Console windows open, they share that one: the Claude in each of them can see it.
- While a terminal is shown, there is an eye in the strip and in that terminal's title. The strip also says when Claude last looked.
- Claude can read there, not type. It sees what is on the screen and what scrolled by before you pressed the button, up to about the last 500,000 characters. Type `clear` to wipe that.
- One small loss: the window can't tell anymore that something is still running in these terminals, so it won't warn you when you close one halfway.
- Close the strip and nothing is shown anymore. It comes back the next time you open Paw Console.

**Know this before you press it:** what Claude reads goes to Anthropic, like anything you type to Claude. If there is a key or a token on that screen, it goes along. Passwords you type for `sudo` don't appear on the screen, so they are not in there. The button keeps Claude from looking by accident. It is not a lock against programs that run under your own name on your computer, and that includes commands you allow Claude to run.

On Mint and Ubuntu, the installer makes a few Tilix settings: a black "Paw Console" profile whose terminals can be shown to Claude, and no start-up warning about shell settings. If Tilix is new on your computer, it also turns on tabs and makes the black profile the default. In Konsole it only adds a black "Paw Console" profile and its colors.

## Privacy

The look and the window send nothing anywhere themselves and collect nothing. A terminal's recent output is kept in memory while that terminal is open, never on disk, and only goes to Claude if you [show it](#show-claude-a-terminal) and Claude looks.

## What changed

See the [changelog](CHANGELOG.md).

## Problems or ideas

[Open an issue](https://github.com/Fett-Ohart/the-hard-way/issues). Yes, you may ask before reading the wiki.

## Credits and small print

Made by Fett. The code is under the [MIT License](LICENSE).

This is a fan-made parody. It is not affiliated with, sponsored by or endorsed by Arch Linux or Anthropic. The Arch Linux name and logo are trademarks of their owner. Tux was created by Larry Ewing with [The GIMP](https://www.gimp.org/). Tilix is a separate project under the MPL 2.0, and Konsole is a separate project by KDE.
