---
title: "QR codes that never expire: types, print size and what's inside"
updated: 2026-11-30
---

### What the generator makes

Pick a type, fill in the fields and the preview redraws as you type. There are six types:

- **Link** — a web address. If you type `example.com` without `https://`, it's added for you; otherwise many phone cameras show the code as plain text instead of offering to open it.
- **Text** — anything else, encoded exactly as typed: a note, a serial number, a short message.
- **Wi-Fi** — network name, password and security type. Phones offer to join the network without anyone typing the password.
- **Contact** — a contact card (vCard 3.0): name, phone, email, company, job title, website, address. Phones offer to save it as a new contact.
- **Email** — opens a new email with the address, and optionally the subject and text, already filled in.
- **SMS** — opens a text message to a number, optionally with the message pre-written.

You can download a **PNG** (1024 × 1024 px) or an **SVG**, which stays sharp at any size. You can change the code and background colors, the margin and the error correction, and add a logo in the middle.

What it doesn't do, so you don't go looking for it:

- **No dynamic codes.** You can't change where a code points after printing it (more on why below).
- **No scan statistics.** Nobody is counting the scans — not us, not a tracking link.
- **No batch generation** of hundreds of codes from a spreadsheet. One code at a time.

### Static vs. dynamic: why these never expire

There are two kinds of QR code. A **static** code holds the content itself: the link, the Wi-Fi password or the contact card is written into the black-and-white pattern. A **dynamic** code holds a short link to a service, and the service redirects to your real address. That redirect is what lets you edit the destination later and count scans — and it's also why the code stops working if the service shuts down, or if a free trial ends and the redirect is switched off.

Every code here is static. Nothing sits between the code and its content, so it works for as long as the content does: a link works while the page is online, a Wi-Fi code works until you change the password. The flip side is that a typo is permanent. Scan the preview with your phone before you print a batch.

### What's actually inside each type

The formats are the standard ones phone cameras understand, so you can check what a code holds:

| Type | Encoded as |
|---|---|
| Wi-Fi | `WIFI:T:WPA;S:<name>;P:<password>;;` |
| Contact | `BEGIN:VCARD` … `END:VCARD`, version 3.0 |
| Email | `mailto:<address>?subject=…&body=…` |
| SMS | `sms:<number>?body=…` |

A few details that make codes scan correctly:

- In Wi-Fi codes, the characters `\ ; , : "` inside a network name or password are escaped with a backslash. Without that, a password like `cafe;2024` would be cut off at the semicolon, and the phone would try the wrong password.
- **Hidden network** adds `H:true` so phones look for a network that doesn't broadcast its name.
- An open network (security "None") gets no password at all.
- Empty contact fields are left out, which keeps the code smaller. Spaces, dashes and brackets are removed from phone numbers.

### How big the code gets

The more you encode, the more squares (modules) the code needs. Measured on this generator:

| Content | Size | L | M | Q | H |
|---|---|---|---|---|---|
| Short link | 23 bytes | 25 | 25 | 29 | 29 |
| Page link | 39 bytes | 29 | 29 | 33 | 37 |
| Link with tracking parameters | 108 bytes | 41 | 45 | 49 | 57 |
| Wi-Fi network | 44 bytes | 29 | 33 | 33 | 37 |
| Contact with name, company, phone, email, website | 157 bytes | 49 | 53 | 61 | 69 |

The numbers are modules per side, without the margin. The maximum a single code can hold is 2,953 bytes at L and 1,273 at H. Past that, the generator tells you the data is too long.

Letters outside the Latin alphabet take more space: one Thai or Japanese character is 3 bytes, so a Thai sentence makes a denser code than an English one of the same length.

### Printing: size, margin, contrast

**The 10:1 rule of thumb.** A phone can scan from roughly ten times the width of the code. A code read from 30 cm (a business card, a menu) needs about 3 cm; from 1 m (a poster), about 10 cm; from 3 m (a shop window), about 30 cm. That's the minimum. In dim light or with older phones, go bigger.

**Module size matters more than code size.** At 3 cm wide, a 29-module link code has modules of about 1 mm, which is very safe. A 69-module contact card at level H gets about 0.43 mm modules, which is borderline on cheap printers. If a contact code comes out dense, drop fields you don't need, lower the error correction, or print it larger.

**PNG or SVG.** The PNG is 1024 px wide, which is enough for screens and for prints up to about 8.7 cm at 300 dpi. For anything bigger, or when a print shop asks for vector artwork, use the SVG.

**Leave the margin.** The standard asks for a clear border of four modules around the code, and that's the default here. Scanners use it to find the code's edges. Cropping it off, or putting text or a frame right against the code, is a common reason a printed code won't scan. Set it to 0 only if you'll add the white space in your layout yourself.

**Dark on light.** Scanners compare brightness, not hue. The generator warns you when the code is lighter than the background (an inverted code many scanners can't read) or when the contrast is below 3:1. A navy code on white is fine. A mid-blue code on mid-grey is not, even if it looks readable to you.

### Error correction and logos

Error correction is redundant data that lets a scanner rebuild a damaged or covered part of the code: about **7% at L, 15% at M, 25% at Q and 30% at H**. More correction means a denser code. M is the default because it handles normal wear and tear without making the code crowded.

When you add a logo, it takes up 20% of the code's width and sits on a plate in the background color. Error correction then switches to **H** and stays there until you remove the logo. The logo is cropped to a square from the center. A logo with its own background usually looks better if you [remove the background](/remove-background) first or make a [round version](/circle-crop).

A logo uses up part of the error-correction budget, which then has less room for dirt, folds and glare. Always test-scan the printed code, not just the screen.

### Privacy

Everything happens in your browser. Wi-Fi passwords, phone numbers and links aren't sent anywhere: there's no server that generates the code and no account.

To put several codes on one printable sheet, download them as PNGs and combine them with [image to PDF](/image-to-pdf).
