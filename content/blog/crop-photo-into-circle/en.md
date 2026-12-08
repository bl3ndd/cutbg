---
title: 'How to Crop a Photo Into a Circle (Free, No Upload)'
description: >-
  Need a round profile picture or logo? Here is how to crop a photo into a
  circle in your browser, free, with no upload and no sign-up.
date: '2026-09-14'
keyword: crop photo into circle
tool: crop-image
---

Round profile pictures are everywhere — Slack, Zoom, Teams, Google accounts, WhatsApp, WordPress author avatars, most website team pages. So when someone asks how to crop a photo into a circle, the honest answer usually surprises them: **you almost never need a circular file.** You need a perfect square with the subject centered, and the app draws the circle for you.

Here's how to get that square right, and what to do in the rare case you genuinely need a round image with transparent corners.

## Why a square crop is the answer 90% of the time

Apps that display circular avatars don't store round images. They store your square (or rectangular) upload and apply a CSS circular mask on top. A circle inscribed in a square touches the middle of each edge, so the visible area is the square minus the four corners — about 21% of the picture gets hidden.

That's the part people get wrong. If you upload a photo where your head fills the frame edge to edge, the circular mask will slice off the top of your hair and both ears. Crop for the circle, not for the square.

## Step by step: a centered square crop

1. Open the [crop tool](/crop-image) in your browser. Nothing uploads — the image is processed on your own device, so a photo of your face never leaves your laptop.
2. Drag a **1:1 square** selection. Lock the aspect ratio if the tool offers it, so you don't end up 4 pixels off and get a squashed avatar.
3. Position the selection so the important content sits in the middle third. For a headshot: eyes roughly a third of the way down, and a visible gap of background above the head and on both sides.
4. Export, then check the result by imagining a circle drawn inside it. Anything touching a corner is going to disappear.
5. If the file is larger than you need, run it through [resize](/resize-image) — 400×400 or 512×512 is plenty for almost any avatar slot — and then [compress](/compress-image) if there's an upload size limit.

A quick sanity test: hold your thumb over each corner of the exported image. If nothing important is under your thumb, the circular crop will look good.

### Logos and product shots

Logos are the trickiest case, because a wordmark is wide and a circle is not. Don't shrink the whole logo until it fits the circle — it'll look tiny. Crop to the icon or monogram part instead, centered, with breathing room. If the logo sits on a background you don't want, [remove the background](/remove-background) first and save as PNG so the transparent area blends into whatever color the platform uses.

## When you really do need a round image

There are a few cases where a square won't do: placing a round headshot on a colored slide, a printed flyer, or an email signature where no CSS mask exists. Options, easiest first:

- **PowerPoint / Google Slides / Canva:** insert your square image, then use the shape crop ("Crop to shape → Oval"). Because your image is already square, the oval becomes a perfect circle.
- **Web pages:** keep the square file and add `border-radius: 50%` in CSS. One line, no image editing, and the file stays smaller.
- **Word or email signature:** insert the picture, then Picture Format → Crop to Shape → Oval.

In every one of those, starting from a properly centered square crop is what makes the result look intentional instead of accidentally decapitated.

## Save as PNG if there's transparency

If your round image will have transparent corners, it must be a PNG — JPG has no alpha channel and will fill the corners with white. If you need to switch formats, the [image converter](/convert-image) handles PNG, JPG and WebP in-browser.

One last note on privacy: profile photos are personal, and most "free circle crop" sites upload your file to a server to process it. Every cutbg tool runs entirely in your browser — no upload, no account, no copy of your face sitting in someone's storage bucket. Close the tab and it's gone.
