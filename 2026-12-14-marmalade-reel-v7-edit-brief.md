# Marmalade reel — V7 edit brief

Measured from the V6 contact sheet, not the master. The sheet is 1080×1152 with
a 192px dead band at the foot: a 10 × 5 grid of 108×192 tiles, seams confirmed
at every multiple of 108 and 192. Fifty 9:16 frames across 24.73s, so the
sampling interval is 0.495s and every timecode below carries ±0.25s. Anything
that reads as a single tile is on screen for somewhere between one frame and
one second. The master settles it; the sheet only narrows it.

## Shot map

| Time | Tiles | Content |
|---|---|---|
| 00.0–02.5 | 00–04 | Overburden builds: crane, eagle, sun, skull, Fosters Lager |
| 02.5–03.0 | 05–06 | Overburden complete, paired down to a panel |
| 03.5 | 07 | Sun and moon on white |
| 04.0–04.5 | 08–09 | 7-Eleven fascia, moon, desert band |
| 04.9–06.9 | 10–14 | Moon, yin-yang, woodcut eye, spiral, photographed eye |
| 07.4–09.9 | 15–20 | Afterpay: footage, then endcard over footage |
| 10.4–10.9 | 21–22 | 0452088071 in neon over the night road |
| 11.4–11.9 | 23–24 | 7-Eleven fascia returns |
| 12.4 | 25 | Electric Fence / RESTLESSNESS with the FA mark |
| 12.9–13.4 | 26–27 | Send Joy, inke. storefront |
| 13.8–14.3 | 28–29 | Desert road |
| 14.8–16.8 | 30–34 | Landscape, figure, salt pan, streetlight, painted panel |
| 17.3–17.8 | 35–36 | Painted texture works, full bleed |
| 18.3–18.8 | 37–38 | Youi: endcard over highway billboard |
| 19.3–20.3 | 39–41 | Line drawing, NEOLIBERAL, HYPERREAL |
| 20.8 | 42 | Monochrome swirl drawing |
| 21.3–21.8 | 43–44 | Overburden returns |
| 22.3 | 45 | 7-Eleven, moon, desert |
| 22.8–23.2 | 46–47 | FA signature |
| 23.7 | 48 | Finn Astle name card |
| 24.2–24.7 | 49 | Black |

## Where the film actually slows

Mean frame-to-frame change between neighbouring samples. A low number means
the picture barely moved across half a second — a hold.

| At | Change | What is holding |
|---|---|---|
| 22.8s | 0.5 | FA signature |
| 10.4s | 1.8 | Neon number |
| 12.9s | 2.1 | Send Joy / inke. |
| 18.3s | 3.2 | Youi endcard |
| 8.9s | 4.0 | Afterpay endcard |
| 21.3s | 6.3 | Overburden return |
| 23.2s | 10.6 | Signature into name card |
| 28→29, 16→17 | 12.3, 12.5 | Desert road; Afterpay footage |

Five of the eight longest holds fall between 7.4s and 13.4s. The stretch from
14.3s to 18.3s never drops below 58. The commercial middle is where the film
sits still, and the experimental stretch is where it does not — which is the
rhythm problem stated as a measurement rather than an impression.

## The cuts

**07.4–09.9, Afterpay.** The slack is the endcard, not the footage. Tiles 18
and 19 are the same composition half a second apart, and tiles 16 and 17 nearly
so. Two near-static holds run back to back. Take roughly 0.5s out of the
endcard hold and leave the footage alone.

**12.4, Electric Fence.** The only composition in the film that survives in a
single sample, between two large changes on either side. Everything around it
gets at least two. Give it a second sample's worth and it sits level with the
work either side.

**18.3–18.8, Youi.** See the corrections below before touching this.

**23.2–24.7, the ending.** The name card changes the picture by 10.6 against a
film whose median is around 60. It is white type on black following white type
on black: a restatement, not a reveal. Cut it and let the signature hold.
That ends the film at about 23.5s, and the page labels the duration in four
places — `src/pages/review/marmalade.astro` lines 86, 91, 105 and 556 — all of
which move from 0:25 to 0:24.

## Two corrections to the review

**The Youi timecode is about a second early.** The Youi endcard is at 18.3 and
18.8 and is gone by 19.3. The 19–21s window is the line drawing, NEOLIBERAL
and HYPERREAL. A note aimed at 19–21s lands on the drawings.

**The harsh join is on the way out of Youi, not into it.** Entering Youi
measures 58.6, which is ordinary for this film. Leaving it, at 18.8s, measures
167.2 — the largest change in the piece, black endcard snapping to near-white
drawing. If something felt wrong around Youi, that is it. Whether it is a fault
is a judgement call: the film already runs a polarity spine through the
yin-yang, the woodcut eye and the swirl drawing, so a black-to-white snap may
be the system working rather than failing.

**The underlying issue is that there are two endcards, built the same way.**
Afterpay at 08.9 and Youi at 18.3 are the same device: client endcard in white
serif on black in the upper band, footage in the lower band, held past half a
second, small rule and credits beneath. Ten seconds apart, the second one reads
as a format. The review flagged both passages separately as conventional
without naming the thing they share. Tightening one and not the other leaves
the rhyme half-broken; whatever is done to the Afterpay endcard should be done
to the Youi endcard.

## Blocked

Trimming the endcard and cutting the name card need the V6 master. Electric
Fence and anything structural at Youi need the project the master was cut from.
