<div align="center">

# The Hard Way

**Claude Code in your terminal, dressed up as a bare Arch Linux installer.**

There is no installer. You are the installer.

![Preview: an ASCII penguin holds up the Arch Linux logo while a bug gets fixed with grumpy package-manager messages](docs/preview.gif)

<sub>A scripted preview of the look. The real thing answers with the real Claude.</sub>

</div>

## What you get

- **A penguin.** Top left, holding up the logo, in full ASCII.
- **Installer manners.** Tool calls read like package-manager output: `::` when something starts, `==>` when it is done, `error:` when it is not.
- **Dry remarks** while you wait. This is covered in the wiki.

Only the looks change. What Claude says, reads and does stays exactly as it was.

## Install the look

You need [Claude Code](https://code.claude.com/docs/en/setup) 2.1.314 or newer. In your terminal:

```bash
claude plugin marketplace add Fett-Ohart/the-hard-way
claude plugin install the-hard-way@fett-fun
```

Start a new `claude` session and enjoy the disapproval.

To get rid of it:

```bash
claude plugin uninstall the-hard-way@fett-fun
```

## Paw Console: a proper window for it (Linux Mint and Ubuntu)

![Paw Console: Claude Code on the left, a terminal beside it, and tabs along the top](docs/window.png)

One icon that opens a big black window with Claude Code on the left, a normal terminal beside it and a second tab. The **+** button adds tabs, and terminals can be dragged by their title bar to snap somewhere else.

```bash
git clone https://github.com/Fett-Ohart/the-hard-way
bash the-hard-way/window/install.sh
```

Then open the menu and type **Paw Console**. Right-click its icon for **The Hard Way**. It uses [Tilix](https://gnunn1.github.io/tilix-web/), a free terminal program, and asks for your password once to install it. To remove it, run `bash the-hard-way/window/install.sh --remove`.

It starts the Claude Code you already have, with your own sign-in, and changes nothing in it.

## Privacy

The look and the window send nothing anywhere and collect nothing.

## Problems or ideas

[Open an issue](https://github.com/Fett-Ohart/the-hard-way/issues). Yes, you may ask before reading the wiki.

## Credits and small print

Made by Fett. The code is under the [MIT License](LICENSE).

This is a fan-made parody. It is not affiliated with, sponsored by or endorsed by Arch Linux or Anthropic. The Arch Linux name and logo are trademarks of their owner. Tux was created by Larry Ewing with [The GIMP](https://www.gimp.org/). Tilix is a separate project under the MPL 2.0.
