# Partnership presentation downloads

The partnership pages contain a responsive bilingual download section that displays the approved presentations only when the corresponding PDF assets exist at build time.

**Remaining release step:** Upload the exact approved PDF binaries (not regenerated copies) to this branch under `public/downloads/`:

| File | SHA-256 |
| --- | --- |
| THEBUMBS_Partnership_2027_EN_Updated.pdf | 0c1b58cfa86cb688a0b6eb3071f8734cc57aac761f3787a62342e3f2898e6ea2 |
| THEBUMBS_Partnership_2027_RO_Updated.pdf | dedb471fa4477ce6ba57aa9e4e9a4ef98d384e91941a3877075616a1d91cc0c4 |

The available GitHub connector can write text or base64 blobs but does not ingest local binary file paths, so the binary upload is not yet complete. Once uploaded, rebuild and verify both download links from both language routes. Do not publish until the approved assets are present and checked. No placeholder links appear on the public page.
