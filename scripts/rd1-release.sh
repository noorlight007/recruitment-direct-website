#!/usr/bin/env bash
set -Eeuo pipefail
trap 'printf "RD1 stopped before switching the live site (line %s)\n" "$LINENO" >&2' ERR
app=/var/www/recruitment-direct-website
service=rd1-website
target=1adba95cbc871b0c9fd253814768a06485578a41
exec 9>/run/lock/rd1-release.lock
flock -n 9
cd "$app"
test "$(systemctl show -p WorkingDirectory --value "$service")" = "$app"
systemctl is-active --quiet "$service"
test -r .env
test -d .next
test "$(git branch --show-current)" = main
old=$(git rev-parse HEAD)
git diff --cached --quiet
if ! git diff HEAD --quiet -- . ':(exclude).env' ':(exclude)yarn.lock'; then
  echo 'Unexpected tracked VPS-local changes. Files:'
  git diff HEAD --name-only -- . ':(exclude).env' ':(exclude)yarn.lock'
  exit 1
fi
git fetch https://github.com/noorlight007/recruitment-direct-website.git main
git merge-base --is-ancestor "$target" FETCH_HEAD
git merge-base --is-ancestor "$old" "$target"
git diff --quiet "$old" "$target" -- .env yarn.lock package.json package-lock.json
stage=$(mktemp -d /var/www/rd1-release.XXXXXX)
git archive "$target" | tar -x -C "$stage"
for name in .env .env.local .env.production .env.production.local; do
  if test -f "$app/$name"; then ln -sfn "$app/$name" "$stage/$name"; fi
done
echo 'Building RD1 before switching the live service'
(cd "$stage" && npm ci --legacy-peer-deps --no-audit --no-fund && npm run build)
test -s "$stage/.next/BUILD_ID"
rollback() {
  trap - ERR
  set +e
  echo "Deployment failed. Restoring the previous version."
  if test -e "$stage/previous-next"; then
    if test -e .next; then mv -T .next "$stage/failed-next"; fi
    mv -T "$stage/previous-next" .next
  fi
  git reset --keep "$old" && systemctl restart "$service" && systemctl is-active --quiet "$service"
  if test "$?" -ne 0; then echo "Rollback needs attention. Backup: $stage"; fi
  exit 1
}
trap rollback ERR
git merge --ff-only "$target"
mv -T .next "$stage/previous-next"
mv -T "$stage/.next" .next
systemctl restart "$service"
curl --retry 8 --retry-connrefused --retry-delay 2 -fsS -H 'Host: rd1.co.uk' http://127.0.0.1:3000/locations/england/middlesbrough -o "$stage/health.html"
grep -Fq 'For contractors hiring on Teesside' "$stage/health.html"
grep -Fq 'North Ormesby' "$stage/health.html"
curl --retry 8 --retry-connrefused --retry-delay 2 -fsS -H 'Host: rd1.co.uk' http://127.0.0.1:3000/job-search -o "$stage/job-search.html"
grep -Fq 'class="view-job"' "$stage/job-search.html"
if grep -Eqi 'class="rate-amount">[[:space:]]*Competitive([[:space:]]|<)' "$stage/job-search.html"; then
  echo 'The job list still shows the Competitive Rate placeholder.'
  false
fi
curl --retry 8 --retry-connrefused --retry-delay 2 -fsS -H 'Host: rd1.co.uk' http://127.0.0.1:3000/ -o "$stage/home.html"
grep -Fq 'UK staffing you can rely on' "$stage/home.html"
grep -Fq '>HIRE NOW</a>' "$stage/home.html"
if grep -Eqi '>AI HIRE NOW<' "$stage/home.html"; then
  echo 'The homepage still contains the legacy hire label.'
  false
fi
for path in hire-now 'hire-now-form?type=quote' 'hire-now-form?type=order' applicant-screening find-staff contact robots.txt sitemap.xml; do
  curl --retry 8 --retry-connrefused --retry-delay 2 -fsS -H 'Host: rd1.co.uk'     "http://127.0.0.1:3000/$path" -o "$stage/${path%%\?*}.html"
done
grep -Fq '<loc>https://rd1.co.uk/hire-now</loc>' "$stage/sitemap.xml.html"
grep -Fq 'https://rd1.co.uk/sitemap.xml' "$stage/robots.txt.html"
grep -Fq 'Request a Staffing Quote' "$stage/contact.html"
legacy_redirect=$(curl -sS -o /dev/null -w '%{redirect_url}' -H 'Host: rd1.co.uk' 'http://127.0.0.1:3000/ai-hire-now-form?type=quote')
[[ "$legacy_redirect" == */hire-now-form\?type=quote ]]
test ! -e public/images/callpilot-logo.png
test ! -e public/assets/callpilot_logo.png
systemctl is-active --quiet "$service"
trap - ERR
printf 'RD1 DEPLOYED %s\n' "$(git rev-parse --short HEAD)"
