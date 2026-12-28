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
  if ! type claude >/dev/null 2>&1; then
    printf 'Claude Code is not installed here. See https://code.claude.com/docs/en/setup\n'
    return 1
  fi
  claude "${args[@]}" "$@"
  printf '\nClaude has closed, and this is a normal terminal now.\nTo start Claude again, type:  paw\n\n'
}
if [[ $PAW_TALK == continue ]]; then paw --continue; else paw; fi
