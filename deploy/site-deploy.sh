#!/usr/bin/env bash
# The only command the site's deploy key can run on the server (see deploy/README.md).
# Standard input: a .tar.gz of the built site. SSH command: the commit id it was built from.
# The site is unpacked into a new folder and switched to in one step, so visitors never see half of a release.
set -euo pipefail
umask 022

sha=${SSH_ORIGINAL_COMMAND:-}
[[ $sha =~ ^[0-9a-f]{40}$ ]] || { echo "Expected a commit id" >&2; exit 1; }

base=/home/solviq/site
exec 9>"$base/.lock"
flock -w 600 9

new="$base/releases/$(date -u +%Y%m%d-%H%M%S)-${sha:0:8}"
mkdir "$new"
trap 'rm -rf "$new"' EXIT
tar -xzf - -C "$new" --no-same-owner

for f in index.html 404.html robots.txt sitemap.xml app-ads.txt .well-known/assetlinks.json prepone/download/index.html; do
  [[ -s $new/$f ]] || { echo "The build has no $f; nothing was changed" >&2; exit 1; }
done
[[ -z $(find "$new" ! -type f ! -type d -print -quit) ]] || { echo "The build may hold only files and folders" >&2; exit 1; }
chmod -R a+rX "$new"

ln -sfn "$new" "$base/current.next"
mv -T "$base/current.next" "$base/current"
trap - EXIT
echo "Live: $(basename "$new")"

# Keep the five newest releases for rolling back.
ls -1d "$base"/releases/* | sort -r | tail -n +6 | xargs -r rm -rf
