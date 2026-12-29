#!/usr/bin/env bash
# Runs once, from the left terminal, when Paw Console opens in Konsole. A Konsole layout opens
# with panes of equal size, so this sets their sizes and adds the second tab. If anything here
# fails, the window still works.
# Paw Console has a Konsole process of its own, so its window is always the first one.
konsole() { timeout 5 dbus-send --session --print-reply --dest="$KONSOLE_DBUS_SERVICE" /Windows/1 "org.kde.konsole.Window.$@"; }
command -v dbus-send >/dev/null || exit 0
for _ in {1..30}; do
  # Looks like (0)[1|(1){2|3}]: the numbers in round brackets are the splits.
  panes=$(konsole viewHierarchy 2>/dev/null | grep -o '([0-9]*)' | tr -d '()')
  [[ $(wc -w <<<"$panes") -ge 2 ]] && break
  sleep .1
done
sleep .4       # the window has to be on the screen before its panes have a size to divide
read -r across down <<<"$(echo $panes)"
[[ -n ${down:-} ]] || exit 0
konsole resizeSplits int32:"$across" array:double:64,36
konsole resizeSplits int32:"$down" array:double:12,88
konsole newSession string:"Paw Console" string:"$PAW_FOLDER"
konsole setCurrentSession int32:1
