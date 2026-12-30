#!/usr/bin/env bash
# Installs Paw Console for this user on Linux Mint or Ubuntu (in Tilix), or on SteamOS and other KDE
# desktops (in Konsole, which is already there). Undo: ./install.sh --remove
# With --use COMMAND, Paw Console starts that command instead of claude.
set -euo pipefail
case "$#:${1:-}" in 0:|1:--remove|2:--use) ;; *) echo "Usage: install.sh [--use COMMAND | --remove]" >&2; exit 2;; esac
here=$(dirname "$(readlink -f "$0")"); dir=$HOME/.local/share/paw-console; app=$HOME/.local/share/applications/paw-console.desktop
id=f0c5a11d-7e2b-4d0e-9a57-0b7a11d3ca11
konsole=$HOME/.local/share/konsole
prof=com.gexperts.Tilix.Profile:/com/gexperts/Tilix/profiles/$id/
if [[ ${1:-} == --remove ]]; then
  # The black profile stays, so it must not start a file that is gone.
  gsettings reset "$prof" use-custom-command 2>/dev/null || true
  gsettings reset "$prof" custom-command 2>/dev/null || true
  gsettings reset "$prof" terminal-title 2>/dev/null || true
  rm -f -- "$app" "$dir"/{paw-console,inside.bashrc,eye.py,eye.json,tux.txt,paw.svg}; rm -f -- "$konsole"/PawConsole.{profile,colorscheme}
  choice=${XDG_CONFIG_HOME:-$HOME/.config}/paw-console; rm -f -- "$choice/command"; rmdir -- "$choice" 2>/dev/null || true
  rm -rf -- "$dir/the-hard-way" "$dir/konsole"; rmdir --ignore-fail-on-non-empty "$dir" 2>/dev/null || true; echo "Paw Console is gone."
  if command -v tilix >/dev/null; then echo "Tilix and its black color profile are still there."; fi
  exit
fi
# SteamOS throws away added system packages with each update, so there the window uses what it has.
fresh=no; in=tilix; menu="Mint menu"
if ! command -v tilix >/dev/null && ! command -v apt-get >/dev/null; then
  command -v konsole >/dev/null || { echo "Paw Console needs Tilix or Konsole, and neither is on this computer." >&2; exit 1; }
  in=konsole; menu="start menu"
elif ! command -v tilix >/dev/null; then
  echo "Installing Tilix, the terminal program Paw Console uses. Your password is needed for this one step."
  sudo apt-get install -y tilix
  fresh=yes
fi
mkdir -p "$dir" "$(dirname "$app")"
cp "$here/paw-console" "$here/inside.bashrc" "$here/eye.py" "$here/eye.json" "$here/tux.txt" "$here/paw.svg" "$dir/"
# The look sits beside this folder in the repository.
if [[ -f $here/../plugin/.claude-plugin/plugin.json ]]; then rm -rf -- "$dir/the-hard-way"; cp -r "$here/../plugin" "$dir/the-hard-way"; fi
chmod +x "$dir/paw-console"
if [[ ${1:-} == --use ]]; then "$dir/paw-console" --use "$2"; fi
if [[ $in == konsole ]]; then
  # A black Konsole profile of our own. Your other profiles and your default stay as they are.
  rm -rf -- "$dir/konsole"; cp -r "$here/konsole" "$dir/konsole"; chmod +x "$dir/konsole/arrange.sh"
  mkdir -p "$konsole"; cp "$here/konsole/PawConsole.colorscheme" "$konsole/"
  profile=$(<"$here/konsole/PawConsole.profile"); printf '%s\n' "${profile//@DIR@/"$dir"}" > "$konsole/PawConsole.profile"
else
# A fresh Tilix gets tabs along the top. An existing one keeps its own settings.
if [[ $fresh == yes ]]; then gsettings set com.gexperts.Tilix.Settings use-tabs true; fi
# Tilix greets most people with a warning about one line in their shell settings. It only
# affects which folder a newly split terminal opens in, so the message is switched off.
gsettings set com.gexperts.Tilix.Settings warn-vte-config-issue false
# Our black profile, added beside the profiles that are already there.
gsettings set "$prof" visible-name 'Paw Console'
gsettings set "$prof" use-theme-colors false
gsettings set "$prof" background-color '#000000'
gsettings set "$prof" foreground-color '#C4C4C4'
# New tabs and splits get a number and a "Show Claude" button too. The title says which is which.
gsettings set "$prof" terminal-title "'\${title}'"
gsettings set "$prof" use-custom-command true
gsettings set "$prof" custom-command "\"'$dir/paw-console' --terminal\""
list=$(gsettings get com.gexperts.Tilix.ProfilesList list)
if [[ $list != *$id* ]]; then
  if [[ $list == *\'* ]]; then list="${list%]}, '$id']"; else list="['2b7c4080-0ddd-46c5-8f23-563fd3ba789d', '$id']"; fi
  gsettings set com.gexperts.Tilix.ProfilesList list "$list"
fi
# On a fresh Tilix, new tabs are black too.
if [[ $fresh == yes ]]; then gsettings set com.gexperts.Tilix.ProfilesList default "$id"; fi
fi
cat > "$app" <<END
[Desktop Entry]
Type=Application
Name=Paw Console
Comment=A big window that runs Claude Code, with terminals beside it
Exec="$dir/paw-console"
Icon=$dir/paw.svg
StartupWMClass=paw-console
Categories=Development;
Actions=continue;plain;

[Desktop Action continue]
Name=Carry on with the last conversation
Exec="$dir/paw-console" --continue

[Desktop Action plain]
Name=Plain Claude Code, without the look
Exec="$dir/paw-console" --plain
END
echo "Done. If a Paw Console window is open, close it first. Then open the $menu and type: Paw Console"
if ! command -v claude >/dev/null && [[ ! -x $HOME/.local/bin/claude ]]; then
  printf 'One more thing: Claude Code for the terminal is not on this computer yet. This installs it:\n  curl -fsSL https://claude.ai/install.sh | bash\n'
fi
