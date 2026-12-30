# Start-up file of the left terminal in Paw Console: your own shell settings, then Claude Code.
[[ -f /etc/bash.bashrc ]] && . /etc/bash.bashrc
[[ -f ~/.bashrc ]] && . ~/.bashrc
[[ :$PATH: == *:$HOME/.local/bin:* ]] || PATH=$HOME/.local/bin:$PATH

# "paw" starts Claude Code the way this window does. The look is loaded for this terminal only.
paw() {
  # The eye: one extra tool, for this window only, that reads the terminal you show Claude.
  # Pressing "Show Claude" is the permission, so Claude Code needn't ask again.
  # The = matters: without it, words after "paw" would be taken for more tool names.
  local args=(--mcp-config "$PAW_HERE/eye.json" --allowedTools=mcp__paw__read_terminal)
  if [[ $PAW_LOOK == hard ]]; then
    # The look draws the penguin itself.
    if [[ -d $PAW_HERE/the-hard-way ]]; then args+=(--plugin-dir "$PAW_HERE/the-hard-way"); else cat "$PAW_HERE/tux.txt"; fi
  fi
  # Set PAW_REMOTE to a name to steer this conversation from the Claude app or claude.ai/code too.
  if [[ -n ${PAW_REMOTE:-} ]]; then args+=(--remote-control "$PAW_REMOTE"); fi
  # The command chosen with --use, or plain claude. Read each time, so a new choice counts at the next "paw".
  local cmd=claude
  if [[ -s $PAW_CHOICE ]]; then read -r cmd <"$PAW_CHOICE" || true; fi
  if [[ $cmd != claude ]] && ! type "$cmd" >/dev/null 2>&1; then
    printf 'Paw Console is set to start "%s", but there is no such command here.\nTo go back to the normal one:  %q --use claude\nThen type:  paw\n' "$cmd" "$PAW_HERE/paw-console"
    return 1
  fi
  if ! type "$cmd" >/dev/null 2>&1; then
    printf 'Claude Code is not installed here. See https://code.claude.com/docs/en/setup\n'
    return 1
  fi
  # eval, because the command may be an alias from your shell settings. --use lets only plain names through.
  eval "$cmd $(printf '%q ' "${args[@]}" "$@")"
  printf '\nClaude has closed, and this is a normal terminal now.\nTo start Claude again, type:  paw\n\n'
}
if [[ $PAW_TALK == continue ]]; then paw --continue; else paw; fi
