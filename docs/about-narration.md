# About narration preview

The player uses a static audio file for each language, rather than generating
speech when a visitor presses Play. Regenerate both files if the About copy
changes, then review the recordings and their pronunciation before release.

- English: [Kokoro v1.0](https://huggingface.co/hexgrad/Kokoro-82M), stock voice am_michael (Apache-2.0).
- Romanian: [Piper ro_RO-mihai-medium](https://huggingface.co/rhasspy/piper-voices/blob/main/ro/ro_RO/mihai/medium/MODEL_CARD), stock voice Mihai (MIT model repository; CC0 dataset).
- Source: headings, body paragraphs, and sign-off from the matching language in
  `components/about-story.tsx`. Names may use phonetic spelling in the narration input.
- Use mono AAC audio at `public/audio/about-en.m4a` and
  `public/audio/about-ro.m4a`. No TTS keys, model weights, or runtime TTS packages
  are included in the site.
