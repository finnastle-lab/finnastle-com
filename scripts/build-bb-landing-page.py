#!/usr/bin/env python3
"""Build the standalone Beyond Bank landing-page review from the full deck.

The deck at public/review/bb-copywriting-acquisition/index.html is one
accreted file: its CSS and JS are layered, and the scripts read elements out
of several chapters at load time. Deleting the other chapters breaks that, so
this keeps the whole document and pins it to chapter 4 instead, hides the deck
chrome, and makes the cross-chapter CTAs inert.

Run from the repo root after any edit to the deck:
    python3 scripts/build-bb-landing-page.py
"""

import re
import shutil
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "public/review/bb-copywriting-acquisition"
OUT = ROOT / "public/review/beyond-bank-landing-page"

SOLO = """
<style id="solo-landing-css">
/* Single-chapter mode: the deck's own chrome has nothing left to navigate. */
.topbar .headchapter,.topbar .navlabel,.topbar nav,footer.toolbar{display:none!important}
.topbar{justify-content:flex-start}
.solo-note{color:var(--muted);opacity:.85}
@media print{.solo-note{display:none}}
</style>
<script id="solo-landing-js">
(()=>{
  // The deck binds ArrowLeft / ArrowRight to chapter paging on document.
  // Nothing to page to here, so swallow them before that listener sees them.
  window.addEventListener('keydown',e=>{
    if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
      if(e.target.closest('input,select,textarea,[contenteditable]'))return;
      e.stopImmediatePropagation();
    }
  },true);
})();
</script>
"""


def chapter(html, cid):
    """Return (start, end) of the <section id="cN"> element."""
    i = html.index('id="%s"' % cid)
    start = html.rindex("<section", 0, i)
    depth = 0
    for m in re.finditer(r"</?section\b", html[start:]):
        depth += 1 if m.group(0) == "<section" else -1
        if depth == 0:
            return start, start + m.end() + 1
    raise ValueError("unbalanced sections around %s" % cid)


def expect(before, after, count, label):
    if before == after:
        raise SystemExit("edit did nothing: %s" % label)
    print("  %-36s %d" % (label, count))


def main():
    html = (SRC / "index.html").read_text(encoding="utf-8")

    # 1 · Title.
    old = "<title>Beyond Bank · Bank on Purpose</title>"
    new = "<title>Beyond Bank · Purple Transactor Account landing page</title>"
    assert old in html, "title not found"
    html = html.replace(old, new, 1)

    # 2 · Pin the deck to chapter 4 before its own init reads the hash.
    hook = '<script>window.bbMotionRequested=location.hash==="#motion";</script>'
    assert hook in html, "init hook not found"
    html = html.replace(
        hook,
        hook + '<script>if(location.hash!=="#c4"){'
        'try{history.replaceState(null,"","#c4")}catch(e){location.hash="#c4"}}</script>',
        1,
    )

    # 3 · Chapter 4 edits.
    start, end = chapter(html, "c4")
    c4 = html[start:end]
    print("chapter 4 edits")

    # Drop the jump to the welcome-email chapter.
    before = c4
    c4 = c4.replace(
        '<button class="textcontrol v75-next" data-flow="c6" type="button">'
        "Preview welcome email ↗</button>",
        "",
        1,
    )
    expect(before, c4, 1, "welcome-email link removed")

    # Label the page for a reader arriving cold. The chapter head only prints;
    # the format line above the frame is what shows on screen.
    before = c4
    c4 = c4.replace(
        '<span class="eyebrow">04 / A bank that works for you</span>',
        '<span class="eyebrow">Beyond Bank · Purple Transactor Account landing page</span>',
        1,
    )
    expect(before, c4, 1, "chapter head relabelled")

    # Sits mid-line on purpose: a 780px rule hides the format line's last span,
    # and that is meant to be "Scroll to explore".
    before = c4
    c4 = c4.replace(
        "<span>Landing page · Purple Transactor Account</span>",
        "<span>Landing page · Purple Transactor Account</span>"
        '<span class="solo-note">Concept copy · not an official Beyond Bank campaign</span>',
        1,
    )
    expect(before, c4, 1, "spec-work note added")

    # The account CTAs opened the onboarding chapter. Make them inert.
    before = c4
    n = c4.count(' data-flow="c6"')
    c4 = c4.replace(' data-flow="c6"', "")
    expect(before, c4, n, "account CTAs made inert")

    # Same for the two in-article links, kept visible as static copy.
    before = c4
    n = 0
    for slug in ("article-member-ownership", "article-switching"):
        c4, k = re.subn(
            r'<a class="v713-context-link" data-flow="%s" href="#%s">' % (slug, slug),
            '<a class="v713-context-link" aria-disabled="true" data-v75-static="" tabindex="-1">',
            c4,
        )
        n += k
    expect(before, c4, n, "article links made static")

    html = html[:start] + c4 + html[end:]

    # 3b · The other chapters stay in the DOM because the deck's scripts read
    # elements out of them at load. Nothing in them is ever shown, so stop the
    # browser fetching their photography and video.
    start, end = chapter(html, "c4")
    rest = [html[:start], html[end:]]
    lazy = 0
    media = 0
    for i, part in enumerate(rest):
        part, k = re.subn(r"<img (?![^>]*\bloading=)", '<img loading="lazy" decoding="async" ', part)
        lazy += k
        part, k = re.subn(r"<video ", '<video preload="none" ', part)
        media += k
        part, k = re.subn(r' poster="assets/[^"]*"', "", part)
        media += k
        rest[i] = part
    print("  %-36s %d" % ("hidden images lazied", lazy))
    print("  %-36s %d" % ("hidden video deferred", media))
    html = rest[0] + html[start:end] + rest[1]

    # 3c · No password on this one. The deck's in-page gate comes out, and
    # functions/review/_middleware.js exempts this path at the edge. The
    # /review/ noindex headers and the robots.txt disallow still apply.
    m = re.search(
        r'<div id="bb-gate".*?</div>\s*<script id="bb-gate-script">.*?</script>',
        html,
        re.S,
    )
    if m is None:
        raise SystemExit("gate markup not found")
    html = html[: m.start()] + html[m.end() :]
    print("  %-36s %d" % ("in-page password gate removed", 1))

    # 4 · Single-chapter chrome.
    assert "</body>" in html
    html = html.replace("</body>", SOLO + "</body>", 1)

    # 5 · Write it out, assets alongside.
    OUT.mkdir(parents=True, exist_ok=True)
    (OUT / "index.html").write_text(html, encoding="utf-8")
    if (OUT / "assets").exists():
        shutil.rmtree(OUT / "assets")
    shutil.copytree(SRC / "assets", OUT / "assets")
    print("wrote %s (%.0f KB) + assets" % (OUT / "index.html", len(html) / 1024))


if __name__ == "__main__":
    main()
