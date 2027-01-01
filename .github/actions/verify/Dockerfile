# CI runs the site checks and browser tests in this image, so its Chromium and system libraries are
# pinned by digest. Renovate updates the tag and digest together with the `playwright` npm package,
# and the tag must match its version in package.json.
FROM mcr.microsoft.com/playwright:v1.66.1-resolute@sha256:07fc423d482c7c7f6d901f2f0ed3b1c8d091210f10d413a4ea03d8d3a24ec8d7
