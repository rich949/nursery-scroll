#!/bin/sh
# Puts Natter online with Google Cloud Run. Run it in Google Cloud Shell: sh natter/server/deploy.sh <project id>
# Run it again to put a newer version up at the same address.
set -e
project=$1; region=${REGION:-europe-west2}
[ -n "$project" ] || { echo "Say which Google Cloud project: sh $0 <project id>" >&2; exit 1; }
cd "$(dirname "$0")/.."
gcloud services enable run.googleapis.com cloudbuild.googleapis.com artifactregistry.googleapis.com --project "$project"
# Two copies at most, so a busy day can't run up a big bill. None at all when nobody's using it.
gcloud run deploy natter --source . --project "$project" --region "$region" --allow-unauthenticated \
  --cpu 4 --memory 6Gi --concurrency 20 --min-instances 0 --max-instances 2 --timeout 60 --cpu-boost --quiet
echo; echo "Natter is at:"; gcloud run services describe natter --project "$project" --region "$region" --format 'value(status.url)'
