#!/usr/bin/env bash
# usage: fetch-assets.sh <dir> name=url ...   (extension taken from url)
set -e
dir=$1; shift; mkdir -p "$dir"
for kv in "$@"; do n=${kv%%=*}; u=${kv#*=}; ext=${u##*.}
  [ -s "$dir/$n.$ext" ] || curl -sSL "$u" -o "$dir/$n.$ext"
  echo "$dir/$n.$ext $(stat -c%s "$dir/$n.$ext")"; done
