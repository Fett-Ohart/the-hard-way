# Start-up file of the left terminal in Paw Console: your own shell settings, then Claude Code.
[[ -f /etc/bash.bashrc ]] && . /etc/bash.bashrc
[[ -f ~/.bashrc ]] && . ~/.bashrc
[[ :$PATH: == *:$HOME/.local/bin:* ]] || PATH=$HOME/.local/bin:$PATH

paw_start() {
  local args=()
  [[ $PAW_TALK == continue ]] && args+=(--continue)
  if [[ $PAW_LOOK == hard ]]; then
    # The look draws the penguin itself and is loaded for this window only.
    if [[ -d $PAW_HERE/the-hard-way ]]; then args+=(--plugin-dir "$PAW_HERE/the-hard-way"); else cat "$PAW_HERE/tux.txt"; fi
  fi
  if ! type claude >/dev/null 2>&1; then
    printf 'Claude Code is not installed here. See https://code.claude.com/docs/en/setup\n'
    return
  fi
  claude "${args[@]}"
  printf '\nClaude has closed, and this is a normal terminal now.\nTo start Claude again, type:  claude\n\n'
}
paw_start
unset -f paw_start
unset PAW_LOOK PAW_TALK PAW_HERE
