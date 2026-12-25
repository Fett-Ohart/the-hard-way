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

## Paw Console: a proper window for it (Linux Mint and Ubuntu)

<img src="window/paw.svg" alt="Paw Console icon: a blue paw on a black tile" width="72">

![Paw Console: Claude Code on the left, a terminal beside it, and tabs along the top](docs/window.png)

<sub>The very first start, when Claude Code asks for its colors. The penguin turns up once that is done.</sub>

One icon that opens a big black window with Claude Code on the left, already wearing The Hard Way, a normal terminal beside it and a second tab. The **+** button adds tabs, and terminals can be dragged by their title bar to snap somewhere else.

```bash
git clone https://github.com/Fett-Ohart/the-hard-way
bash the-hard-way/window/install.sh
```

Then open the menu and type **Paw Console**. The look comes with it, so you don't need the step above. Right-click the icon if you want plain Claude Code. It uses [Tilix](https://gnunn1.github.io/tilix-web/), a free terminal program, and asks for your password once to install it. To remove it, run `bash the-hard-way/window/install.sh --remove`.

It starts the Claude Code you already have, with your own sign-in, and changes nothing in it: the look is loaded for that window only. If Claude closes, the terminal stays, and `paw` starts it again. It opens in a folder of its own, `paw-console` in your home folder. The first time, Claude Code asks whether you trust that folder, and it remembers your answer. To work somewhere else, start it with `~/.local/share/paw-console/paw-console /path/to/folder`.

The installer makes a few Tilix settings: a black "Paw Console" profile, and no start-up warning about shell settings. If Tilix is new on your computer, it also turns on tabs and makes the black profile the default.

## Privacy

The look and the window send nothing anywhere and collect nothing.

## Problems or ideas

[Open an issue](https://github.com/Fett-Ohart/the-hard-way/issues). Yes, you may ask before reading the wiki.

## Credits and small print

Made by Fett. The code is under the [MIT License](LICENSE).

This is a fan-made parody. It is not affiliated with, sponsored by or endorsed by Arch Linux or Anthropic. The Arch Linux name and logo are trademarks of their owner. Tux was created by Larry Ewing with [The GIMP](https://www.gimp.org/). Tilix is a separate project under the MPL 2.0.
