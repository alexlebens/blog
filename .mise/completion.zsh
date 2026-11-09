# Compdef for mise task arguments in blog
# Integrates with the shared `_mise_task_arg_completers` hook array so it does not
# overwrite other repository task completions (like infrastructure or docs).

_blog_mise_task_args() {
  local task="$1"
  shift

  case "$task" in
    check:trivy)
      _files -/
      return 0
      ;;
    check:links)
      _arguments \
        '--site-dir[Directory of built static site]:directory:_files -/' \
        '--build[Build site before checking]' \
        '(-h --help)'{-h,--help}'[Show help]'
      return 0
      ;;
    *)
      return 1
      ;;
  esac
}

# Register the blog completer hook if not already present
if [[ -z "${_mise_task_arg_completers[(r)_blog_mise_task_args]}" ]]; then
  _mise_task_arg_completers+=(_blog_mise_task_args)
fi

# Define the shared dispatcher if a previous completion file has not already defined it
if ! whence -w _mise_with_task_args >/dev/null 2>&1; then
  typeset -ga _mise_task_arg_completers
  if [[ -z "${_mise_task_arg_completers[(r)_blog_mise_task_args]}" ]]; then
    _mise_task_arg_completers+=(_blog_mise_task_args)
  fi

  _mise_with_task_args() {
    local -a raw_args
    raw_args=("${words[@]}")

    local subcmd=""
    local subcmd_idx=-1
    local i=2

    while (( i <= ${#raw_args} )); do
      local w="${raw_args[i]}"
      case "$w" in
        -C|--dir|--cd)
          (( i += 2 ))
          continue
          ;;
        -*)
          (( i++ ))
          continue
          ;;
        *)
          subcmd="$w"
          subcmd_idx=$i
          break
          ;;
      esac
    done

    if [[ "$subcmd" == "run" || "$subcmd" == "r" ]]; then
      local task=""
      local task_idx=-1
      local j=$(( subcmd_idx + 1 ))

      while (( j <= ${#raw_args} )); do
        local w="${raw_args[j]}"
        case "$w" in
          -*)
            (( j++ ))
            continue
            ;;
          *)
            task="$w"
            task_idx=$j
            break
            ;;
        esac
      done

      if [[ -n "$task" && CURRENT -gt task_idx ]]; then
        local completer
        for completer in "${_mise_task_arg_completers[@]}"; do
          if "$completer" "$task"; then
            return 0
          fi
        done
      fi
    fi

    if whence -w _mise >/dev/null 2>&1; then
      _mise "$@"
    else
      _default "$@"
    fi
  }

  compdef _mise_with_task_args mise
fi

