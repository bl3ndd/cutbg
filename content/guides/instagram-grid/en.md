---
title: Instagram grid maker, and how to make the puzzle line up on today's 3:4 grid
updated: 2026-11-13
---

### How the split works

1. Drop a photo.
2. Set **Rows** and **Columns**, from 1 to 6 each (3 × 3 to start).
3. Leave **Crop to fit** on or turn it off. More on this below, because it decides whether your grid lines up.
4. Press **Split** and download `grid.zip`.

The preview shows exactly the area that will be cut, with lines where the tiles split. The tiles are named by position: `tile-r1-c1.jpg` is the top-left, `tile-r1-c3.jpg` the top-right, `tile-r3-c3.jpg` the bottom-right. They're saved in the format you uploaded (JPG at quality 92, PNG stays PNG), with no metadata. A HEIC photo from an iPhone comes out as JPG tiles.

### Square tiles vs. the 3:4 profile grid

This is the part most grid-maker pages skip. Instagram's profile grid used to show square thumbnails, and a square-tile puzzle fit perfectly. Since January 2025 the profile grid shows **3:4 portrait thumbnails**, center-cropped from each post. In May 2025 Instagram also started accepting 3:4 photos as posts without cropping them.

What that means for each setting:

- **Crop to fit on** trims your photo to the shape of the grid, so that every tile is **square**. In the 3:4 grid each square is shown with about 12.5% cut off its left and right sides. Across a row, a quarter of every tile's width is missing at the seams. The full puzzle doesn't line up on the profile, though each post looks complete when opened.
- **Crop to fit off** uses the whole photo, and each tile gets the photo's shape divided by the grid. If the photo has the right proportions, the tiles come out **exactly 3:4** and the grid lines up.

So for a seamless puzzle on the current profile, start with a photo in the right shape and turn Crop to fit **off**:

| Grid | Photo shape you need | Where to get it |
|---|---|---|
| 3 × 1 (one row) | 9:4 (wide) | Crop a landscape photo |
| 3 × 2 | 9:8 (almost square) | Crop a square or landscape photo |
| **3 × 3** | **3:4 (portrait)** | A portrait photo straight from a phone camera |
| 3 × 4 | 9:16 (tall) | A phone screenshot or vertical video frame |

A phone held upright shoots 3:4 by default, so a 3 × 3 grid from an uncropped portrait photo just works. For the other shapes, trim the photo with [Crop image](/crop-image) in Free mode. It shows the result's size in pixels, so you can check the ratio: a 3600 × 1600 crop, for example, gives 1200 × 1600 tiles in a 3 × 1 grid.

When you upload each tile, check that Instagram's crop screen keeps the full 3:4 frame and doesn't zoom in to square or 4:5.

If you'd rather keep square tiles (for a carousel, say, or if your audience mostly sees posts in the feed), Crop to fit on is the right choice.

### Posting order

Instagram puts the newest post at the top-left of your profile. So you post the puzzle **backwards**, starting with the bottom-right tile and ending with the top-left:

For a 3 × 3 grid:

1. `tile-r3-c3`, `tile-r3-c2`, `tile-r3-c1`
2. `tile-r2-c3`, `tile-r2-c2`, `tile-r2-c1`
3. `tile-r1-c3`, `tile-r1-c2`, `tile-r1-c1`

General rule: highest row number first, and inside each row, highest column number first.

### Keeping it lined up

- **Use 3 columns.** The profile grid is three posts wide. A 2- or 4-column split won't line up on the profile at all. Other column counts are only useful for carousels (see below).
- **Post in multiples of three.** As long as each puzzle adds full rows, it keeps its shape no matter how many posts came before. A single unrelated post afterwards shifts every tile one place to the right and breaks the picture. If you want to post something else later, post three at a time, or plan a new row.
- **Watch your pinned posts.** You can pin up to three posts, and they always sit at the start of the grid. Pin one and the puzzle shifts by one. Unpin, or pin three to fill a whole row.
- **Reorder instead of deleting.** In June 2026 Instagram began rolling out a **Reorder grid** option: long-press a post on your profile and drag it into place. It's rolling out gradually, so you might not have it yet. If you do, it's the easiest fix for a tile posted in the wrong spot.
- **Post all tiles in one session**, so followers don't see a half-finished puzzle for days.

### Other uses: carousel panoramas

Set **Rows** to 1 and **Columns** to 2–6 with Crop to fit on, and you get square slices of a wide photo. Post them as one carousel in order (`c1` first) and swiping reveals the panorama. Unlike the profile grid, a carousel shows slides in the order you add them, so there's no need to reverse anything.

### Size and quality

The tiles are cut straight from your photo's pixels without resizing, so tile size depends on the original. A 12-megapixel portrait photo (3024 × 4032) cut 3 × 3 gives 1008 × 1344 tiles, a little under Instagram's commonly recommended 1080 × 1440 for 3:4. Instagram resizes uploads anyway, so that's fine. Photos above about 16.7 megapixels are scaled down before cutting, because that's the largest canvas Safari on iPhone can handle, and the page tells you when it happens.

If a split fails with "the image is too small for this many tiles", the photo has fewer pixels than the grid has tiles in some direction. Use fewer rows or columns.

### Related tools

To add your handle to the image before cutting, use [Watermark image](/watermark-image). For a matching round profile picture, use [Circle crop](/circle-crop). And to post a single photo in the right size instead, see [Resize image](/resize-image).
