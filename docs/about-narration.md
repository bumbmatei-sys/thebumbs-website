# About narration preview

The player uses a static audio file for each language, rather than generating
speech when a visitor presses Play. Regenerate both files if the About copy
changes, then review the recordings and their pronunciation before release.

- Both languages: [Supertonic 3](https://huggingface.co/Supertone/supertonic-3) (OpenRAIL-M).
  English uses stock voice M3; Romanian uses stock voice F2. No voice cloning.
- Source: headings, body paragraphs, and sign-off from the matching language in
  `components/about-story.tsx`. Names may use phonetic spelling in the narration input.
- Use mono AAC audio at `public/audio/about-en-v2.m4a` and
  `public/audio/about-ro-v2.m4a`. No TTS keys, model weights, or runtime TTS packages
  are included in the site.
