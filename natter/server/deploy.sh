#!/bin/sh
# Puts Natter online with Google Cloud Run. Run it in Google Cloud Shell: sh natter/server/deploy.sh
# It uses the project that Cloud Shell has open. To use another, put its id on the end.
# Run it again to put a newer version up at the same address.
set -e
project=${1:-${DEVSHELL_PROJECT_ID:-$(gcloud config get-value project 2>/dev/null)}}; region=${REGION:-europe-west2}
[ -n "$project" ] && [ "$project" != "(unset)" ] || { echo "Pick a project at the top of the page first, or put its id on the end: sh $0 <project id>" >&2; exit 1; }
echo "Putting Natter online in the project $project."
cd "$(dirname "$0")/.."
gcloud services enable run.googleapis.com cloudbuild.googleapis.com artifactregistry.googleapis.com --project "$project"
# In a new project, the account that builds it may not be allowed to yet. It can take a minute to exist and a few more to be let in.
builder="$(gcloud projects describe "$project" --format 'value(projectNumber)')-compute@developer.gserviceaccount.com"
if [ -z "$(gcloud projects get-iam-policy "$project" --flatten bindings --filter "bindings.role=roles/run.builder AND bindings.members=serviceAccount:$builder" --format 'value(bindings.role)')" ]; then
  n=0; until gcloud projects add-iam-policy-binding "$project" --member "serviceAccount:$builder" --role roles/run.builder --condition None --quiet >/dev/null; do
    n=$((n + 1)); [ $n -lt 8 ] || { echo "Couldn't let $builder build it. Is billing switched on for $project?" >&2; exit 1; }; sleep 15; done
  echo "Waiting three minutes for Google to catch up."; sleep 180
fi
# Two copies at most, so a busy day can't run up a big bill. None at all when nobody's using it.
gcloud run deploy natter --source . --project "$project" --region "$region" --allow-unauthenticated \
  --cpu 4 --memory 6Gi --concurrency 20 --min-instances 0 --max-instances 2 --timeout 60 --cpu-boost --quiet
echo; echo "Natter is at:"; gcloud run services describe natter --project "$project" --region "$region" --format 'value(status.url)'
