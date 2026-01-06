#!/bin/bash
# Script to replace NEXT_PUBLIC_BACKEND_URL API calls with proxy route
find components -type f -name "*.tsx" | while read file; do
  # Replace pattern: ${process.env.NEXT_PUBLIC_BACKEND_URL}/api/v1/event/${...}
  sed -i 's|${process\.env\.NEXT_PUBLIC_BACKEND_URL}/api/v1/event/${\([^}]*\)}|${process.env.NEXT_PUBLIC_BACKEND_URL ? `${process.env.NEXT_PUBLIC_BACKEND_URL}/api/v1/event/${$1}` : `/api/sofascore/event/${$1}`}|g' "$file"
done
