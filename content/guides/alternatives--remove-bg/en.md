---
title: remove.bg vs cutbg, and what changes on December 1, 2026
updated: 2026-11-25
---

### <span class="rbg-open">remove.bg is closing as a standalone site</span><span class="rbg-closed">remove.bg closed as a standalone site on December 1, 2026</span>

This matters more than any feature comparison. remove.bg's own FAQ says that from **December 1, 2026, at 9:00 a.m. CET** the standalone website "will no longer be available". Here's what the FAQ says happens to each part:

| What you use | What happens |
|---|---|
| The website and your account | Gone after the cutoff. Export your invoices and credit usage report before then |
| Pay-as-you-go credits | Unused credits expire on December 1 |
| Monthly or annual subscription | Works until the cutoff, then ends. Annual plans get a pro-rata refund |
| Self-service API | Stops accepting requests. The API moves to Leonardo.Ai, also owned by Canva |
| Photoshop plugin, desktop app, other integrations | Discontinued |
| Enterprise API contracts | Not affected |

remove.bg points website users to Canva's Background Remover. Before you switch, know that Canva's help center lists Background Remover as a paid-plan feature, not part of Canva Free, and it describes limits of 9 MB per photo, with results above 10 megapixels scaled down to 10 MP. So "use Canva instead" usually means "pay for Canva Pro".

(Facts checked on remove.bg/faq and remove.bg's help center on November 13, 2026.)

### When remove.bg (or its successors) is the better choice

Be honest with yourself about the job:

- **You need more than 16 megapixels.** Paid remove.bg output goes up to 50 MP (about 5774 × 8660). cutbg scales anything over 4096 px on the long side or 16 MP down before cutting it out. For a billboard or a large print, that's a real limit.
- **You process hundreds of images automatically.** A server API in a script or a shop backend is the right tool. cutbg does one image at a time, by hand, in a browser tab. After December 1 that API lives at Leonardo.Ai.
- **You want the cutout inside a design.** If the next step is a poster or a social post in Canva anyway, removing the background there saves a download and an upload.

### Resolution, in actual numbers

| | Free | Paid |
|---|---|---|
| remove.bg website | 0.25 MP (about 625 × 400) | Up to 50 MP, 22 MB input |
| cutbg | Up to 16 MP and 4096 px on the long side | No paid tier |

A typical 12 MP phone photo (4032 × 3024) is under both caps, so it comes back from cutbg at full size. A 48 MP photo comes back at roughly 4096 × 3072. On remove.bg's free tier the same photo comes back at about 577 × 433 pixels, which is fine for a thumbnail and not much else.

### How the cutout itself differs

- **Where it runs.** remove.bg uploads the photo and sends back the result. cutbg runs an IS-Net segmentation model in your browser. The first time, it downloads about 56 MB of model files. After that the browser caches them, so later runs start faster.
- **Speed.** remove.bg's servers are fast and don't care how old your phone is. cutbg takes a few seconds on a laptop and longer on an older phone, and very large photos can run out of memory in a phone browser.
- **Output.** cutbg always gives you a PNG named `yourphoto-nobg.png`, with a transparent, white, black or custom color background. There's no option to put a photo behind the subject or add a shadow.
- **Hard subjects.** Glass, smoke, fine fur against a busy background and group photos are hard for any automatic model. If one result disappoints, try cropping tighter around the subject first with [Crop Image](/crop-image) and run it again.

### Which one for which task

| Task | Better pick |
|---|---|
| One product photo for a marketplace listing | cutbg, white background |
| A profile picture or avatar | cutbg, then [Circle Crop](/circle-crop) |
| A photo of an ID, a child or a private space | cutbg, since nothing is uploaded |
| A 50 MP studio shot for large print | Paid remove.bg until December 1, then Canva Pro or a desktop editor |
| 500 catalog images every week | An API (Leonardo.Ai after the switch) |
| Background removal as one step in a Canva design | Canva |

### Moving over from remove.bg

- **Use up your credits first.** Pay-as-you-go credits expire on December 1 and aren't refunded. Spend them on the large or high-volume jobs cutbg can't do.
- **Download your history.** Invoices and the credit usage report can't be downloaded after the cutoff.
- **Batch habits.** cutbg handles one image at a time on purpose, because the model is heavy and phones run out of memory. For a few dozen photos that's fine. For more, an API is the honest answer.
- **File size after the cutout.** A transparent PNG is large. If you picked a solid background, convert it with [PNG to JPG](/convert-image) and shrink it with [Compress Image](/compress-image) for an upload form.

### The privacy difference, concretely

remove.bg's privacy policy says uploaded images are processed and returned, and the company will "delete them shortly after". No exact time is given. The same policy allows it to analyze account activity and uploads to train its models. Its feedback dialog also asks whether you want to contribute an image to improve the AI. That's opt-in, but it means images do get kept when people agree.

With cutbg there's no upload step to have a policy about. The photo is decoded and cut out in the browser tab, and the result is made on your device. You can check it yourself: once the model has loaded, switch on airplane mode and run another image.
