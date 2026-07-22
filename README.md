# WINMAR West — Residential Training Site

Offline backup / working copy of the site published at
**https://winmarwest-residential-training.manus.space**

Mirrored from the live deployment on **2026-07-22**. This is the built
(Vite/React) output, made fully self-contained: all images that were served
from external Manus/CloudFront CDNs have been downloaded into `media/` and the
references rewritten to local paths, so the site survives even if Manus goes away.

## Structure

```
index.html                 # entry page (single-page app)
assets/index-*.css         # bundled styles
assets/index-*.js          # bundled app
media/                     # all images, pulled local from the CDNs
```

## Preview locally

The app uses root-relative paths, so open it through a local web server (not by
double-clicking the file):

```bash
cd winmarwest-residential-training
python3 -m http.server 8000
# then open http://localhost:8000
```

## Notes

- Two external `<script>` tags remain by design and are harmless: Plausible
  analytics and the Manus space-editor overlay. They simply no-op offline.
- YouTube thumbnails load from `img.youtube.com` at runtime (dynamic video IDs),
  so they are intentionally left as remote references.
- The original **editable Manus project** is not included here — this is the
  deployed build. Keep editing in Manus and re-mirror to update this backup.
