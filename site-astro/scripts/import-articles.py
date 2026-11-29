"""One-off import of the articles on the current site into src/content/articles.json.

    python scripts/import-articles.py      (run from site-astro/)

Reads ../blogs/*.html, copies their images to public/assets/blog/, and replaces long dashes.
The hand-built data modelling page keeps its text only: its interactive figures are dropped.
"""
import html, json, re, shutil
from datetime import datetime
from html.parser import HTMLParser
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OLD = ROOT.parent


def undash(s):
    for dash in ("&mdash;", "—"):
        s = re.sub(r"\s*" + dash + r"\s*", ", ", s)
    s = s.replace("&ndash;", "–")
    s = re.sub(r"(?<=\d)\s*–\s*(?=\d)", " to ", s)
    return s.replace("–", "-")


class TextOnly(HTMLParser):
    """Keep reading content from the hand-built page; drop figures, bylines and widgets."""
    KEEP = {"h2", "h3", "p", "ul", "ol", "li", "strong", "em", "code", "pre", "a"}
    SKIP_CLASS = re.compile(r"read-stats|spacer|footnote|eyebrow|byline|figure|author|next|cta|tags|share|hash|series|foot")
    VOID = {"br", "img", "input", "hr", "meta", "link"}

    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.out, self.stack, self.skip = [], [], 0

    def handle_starttag(self, tag, attrs):
        if tag in self.VOID:
            return
        a = dict(attrs)
        drop = tag in ("figure", "svg", "script", "style", "h1", "button") or bool(self.SKIP_CLASS.search(a.get("class") or "")) or a.get("class") == "deck"
        self.stack.append((tag, drop))
        self.skip += drop
        if not self.skip and tag in self.KEEP:
            href = a.get("href", "")
            self.out.append(f'<a href="{html.escape(href)}">' if tag == "a" and href.startswith("http") else "" if tag == "a" else f"<{tag}>")

    def handle_endtag(self, tag):
        while self.stack:
            t, drop = self.stack.pop()
            if not self.skip and t in self.KEEP and t == tag:
                if t != "a" or any(x.startswith("<a ") for x in self.out[-6:]):
                    self.out.append(f"</{t}>")
            self.skip -= drop
            if t == tag:
                break

    def handle_data(self, data):
        if not self.skip:
            self.out.append(html.escape(data, quote=False))


def copy_assets(body):
    def one(m):
        rel = m.group(1)
        dest = ROOT / "public" / rel
        dest.parent.mkdir(parents=True, exist_ok=True)
        shutil.copy2(OLD / rel, dest)
        return f'src="/{rel}"'
    return re.sub(r'src="\.\./(assets/[^"]+)"', one, body)


articles = []
for page in sorted((OLD / "blogs").glob("*.html")):
    s = page.read_text(encoding="utf-8")
    cover = ""
    if "post-body" in s:
        title = re.search(r"<h1>(.*?)</h1>", s, re.S).group(1)
        meta = re.search(r'<p class="muted">(.*?)</p>', s, re.S).group(1)
        series = re.search(r'<span class="eyebrow">(.*?)</span>', s).group(1)
        body = s[s.index("</p>", s.index('<p class="muted">')) + 4:s.index('<p class="back">')]
        m = re.search(r'<img class="cover" src="\.\./(assets/[^"]+)"[^>]*>', body)
        if m:
            cover = "/" + m.group(1)
            copy_assets(f'src="../{m.group(1)}"')
            body = body.replace(m.group(0), "")
        body = copy_assets(body)
        found = re.search(r"([A-Z][a-z]+ \d{1,2}, \d{4})", meta)
        date = datetime.strptime(found.group(1), "%B %d, %Y")
        slug = page.stem
    else:
        title = re.sub(r"<[^>]+>", "", re.search(r'<h1 class="title">(.*?)</h1>', s, re.S).group(1))
        parser = TextOnly()
        parser.feed(s[s.index("<article>"):s.index("</article>")])
        body = "".join(parser.out)
        body = re.sub(r"<(p|li|ul|ol|h2|h3)>\s*</\1>", "", body)
        body = re.sub(r"\s*\n\s*", "\n", body)
        body = re.sub(r"\s*<em>Field Notes[^<]*</em>\s*$", "", body.strip())
        body = re.sub(r"^\s*Apr 5, 2025\s*", "", body)
        series, date, slug = "Article", datetime(2025, 4, 5), "building-a-solid-foundation"
    plain = re.sub(r"<[^>]+>", " ", body)
    first = re.search(r"<p>(.*?)</p>", body, re.S)
    summary = html.unescape(re.sub(r"<[^>]+>", "", first.group(1))).strip()
    if len(summary) > 150:
        summary = summary[:150].rsplit(" ", 1)[0] + "..."
    # images need alt text; the figure caption already describes the inline ones
    body = body.replace('alt=""', 'alt="Figure from the article"')
    articles.append(dict(slug=slug, title=undash(html.unescape(title)).strip(), series=undash(html.unescape(series)).replace(" · ", ", "),
                         date=date.strftime("%Y-%m-%d"), label=f"{date.day} {date.strftime('%B %Y')}",
                         minutes=max(1, round(len(plain.split()) / 200)), cover=cover,
                         summary=undash(summary).replace("…", "..."), body=undash(body)))

articles.sort(key=lambda a: a["date"], reverse=True)
assert len(articles) == 16, len(articles)
assert not re.search("[–—]", json.dumps(articles, ensure_ascii=False))
(ROOT / "src" / "content").mkdir(parents=True, exist_ok=True)
(ROOT / "src" / "content" / "articles.json").write_text(json.dumps(articles, ensure_ascii=False, indent=1), encoding="utf-8")
for a in articles:
    print(a["date"], a["minutes"], len(a["body"]), a["slug"][:50])
