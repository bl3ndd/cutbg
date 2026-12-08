---
title: '1200 x 627 Pixels: Aspect Ratio (1.91:1) and How to Resize to It'
description: >-
  1200 x 627 pixels is a 1.91:1 aspect ratio, the link preview size for LinkedIn
  and display ads. What it's for, and how to crop and resize any photo to it free
  in your browser.
date: '2026-08-10'
keyword: 1200 x 627 pixels
tool: resize-image
---

If you have been handed a spec sheet that says "1200 x 627 px" and you are not sure what to do with it, you are almost certainly making a **link preview image** — the thumbnail that shows up when a URL is shared on LinkedIn, or the creative for a display/discovery ad unit. It is a wide, shallow rectangle at roughly a 1.91:1 aspect ratio, and it is unforgiving: feed almost any normal photo into it and something important gets sliced off.

Here is how to get a clean 1200 x 627 image from whatever you already have, without installing anything or handing your file to a server.

## Why 1200 x 627 specifically

The 1.91:1 ratio (1200 x 627, and its cousins 1200 x 628 and 1200 x 630) is the standard "landscape link card" shape used across the social web. Platforms crop whatever you upload to fit it, so if you supply the exact dimensions yourself you control the crop instead of letting an algorithm guess. 1200 pixels wide is also comfortably above the minimum for retina displays, so text and logos stay sharp on high-density screens.

A few practical notes before you start:

- Don't upscale. If your source image is only 800 px wide, stretching it to 1200 will look soft. Start with something at least 1200 px on the long edge.
- Keep text away from the edges. Different surfaces trim a few pixels, and some overlay a play button or a domain label in a corner.
- Aim for well under 1 MB. Big previews load slowly and some scrapers give up on them.

## Step 1: crop to the right shape first

This is the step most people skip, and it is why their images end up looking squashed. Resizing changes pixel dimensions; cropping changes the *shape*. If your photo is a 4:3 snapshot and you resize it straight to 1200 x 627, you either distort it or get letterbox bars.

Open your image in the [crop tool](/crop-image) and cut a wide horizontal band that contains the part you actually care about — the product, the face, the headline. Roughly 1.91 times as wide as it is tall. If your subject is dead centre, crop slightly high: preview cards often sit above a headline, and a little extra space at the top reads better than a chopped forehead.

## Step 2: resize to exactly 1200 x 627

Now drop the cropped file into the [resize tool](/resize-image) and enter 1200 for width and 627 for height. Because you already cropped to nearly the right ratio, the resize is a straight scale-down with no visible stretching. Downscaling is the safe direction — detail gets averaged rather than invented, so the result stays crisp.

If you are producing several sizes for the same campaign, do the crop once and then resize the cropped copy repeatedly. That way every version shares the same composition.

## Step 3: pick the right format and trim the file size

Photographs belong in JPG. Flat graphics, screenshots and anything with hard-edged text or a transparent area belong in PNG. If your source is a HEIC from an iPhone or a WebP you saved from a browser, run it through the [format converter](/convert-image) first so every platform can read it.

Then check the weight. A 1200 x 627 JPG should land somewhere between 100 KB and 300 KB for a photo. If yours is 2 MB, push it through the [compressor](/compress-image) and target around 200 KB — at these dimensions the difference is invisible in a feed but the load time is noticeably better.

## Test the crop before you publish

View the finished file at about 400 px wide on your phone. That is roughly the size people will actually see it. If the logo is illegible or the subject reads as an abstract shape, go back and crop tighter — link previews reward simple, high-contrast compositions with one clear focal point.

## Nothing leaves your computer

Every tool on cutbg runs entirely inside your browser tab using your own device's processing power. Your image is never uploaded, never stored, and never seen by us — which matters when the creative is an unreleased product shot or a client's campaign asset. There is no sign-up, no watermark and no file-count limit, so you can iterate on a crop ten times until it looks right. It even keeps working if your connection drops mid-session.
