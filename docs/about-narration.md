# About narration preview

English About has one static audio file. No speech is generated when
a visitor presses Play. Romanian About stays text-only.

- Voice: Cedar in [OpenAI.fm](https://www.openai.fm/). The recording starts
  with the About title and contains no spoken credit. The preview is identified
  as AI-generated when shared, and the controls have an accessible label.
  Before a production release, confirm how to provide a clear AI disclosure
  without changing the audio or visible player controls.
- Source: the English About heading, paragraphs, and sign-off in
  `components/about-story.tsx`. If the copy changes, regenerate the track and
  verify the full text, pacing, and name pronunciation before release.
- Asset: mono AAC at `public/audio/about-en-cedar-warm.m4a`. No runtime TTS key or
  model is included in the site.

## First Journal article

Use the warmer Cedar delivery: spoken, personal, not oratorical. Read exactly
the English title and body of “Why we’re keeping a journal” from `lib/blog.ts`,
with no added announcement. Use paragraph breaks for natural pauses and say
“Matei and Larisa” in the sign-off. Pass the finished static audio path as
`audioSrc` only on the English route for that slug. Leave the Romanian route
as text and do not render a placeholder player while the recording is pending.
