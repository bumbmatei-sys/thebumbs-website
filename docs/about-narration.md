# About narration preview

English About has one static audio file, so no speech is generated when
a visitor presses Play. Keep Romanian About text-only for now.

- Voice: Cedar in [OpenAI.fm](https://www.openai.fm/). The recording starts with
  a spoken AI disclosure while keeping the visible player controls minimal.
- Source: the English About heading, paragraphs, and sign-off in
  `components/about-story.tsx`. If the copy changes, regenerate the track and
  verify the full text, pacing, and name pronunciation before release.
- Asset: mono AAC at `public/audio/about-en-cedar.m4a`. No runtime TTS key or
  model is included in the site.
