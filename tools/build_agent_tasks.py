#!/usr/bin/env python3
"""Write agent-tasks.md and agent-tasks.html, static copies of the site's "Agent tasks" tab that
need no JavaScript, from data.js (window.FAMILY.agent and window.FAMILY.tasks).
Run after every change to the tasks:
    python3 tools/build_agent_tasks.py
"""
import html
import json
import os
import re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SITE = "https://shaharmalul1214.github.io/family-tree-hemy-site/"
KIND = {"email": "Email", "request": "Online request", "web": "Web search",
        "web+email": "Search + email", "prepare": "Prepare for the family"}
LANG = {"he": "Hebrew", "fr": "French", "it": "Italian", "en": "English"}

src = open(os.path.join(ROOT, "data.js"), encoding="utf-8").read()
marker = "window.FAMILY = "
d = json.loads(src[src.index(marker) + len(marker):].rstrip().rstrip(";"))
A, tasks = d.get("agent", {}), d.get("tasks", [])
P = {p["id"]: p for p in d["people"]}
Q = {q["id"]: q for q in d["questions"]}
S = {x["id"]: x for x in d["sources"]}


def pname(pid):
    p = P.get(pid)
    if not p:
        return pid
    names = p.get("names", [])
    latin = [n["latin"] for n in names if n.get("latin")]
    hebrew = [n["he"] for n in names if n.get("he")]
    return (latin or hebrew or [p.get("label") or pid])[0]


out = []
w = out.append
w(f"# {A.get('title', 'Research tasks for AI agents')}: Hemy (Hemi) and Shapira family tree")
w("")
w(f"Site: {SITE} (Hebrew and English). The same content is on the site's \"Agent tasks\" tab: {SITE}#tab=tasks&lang=en, and as a static web page: {SITE}agent-tasks.html")
w(f"All data: {SITE}data.js (`window.FAMILY = {{...}}`, JSON: people, relations, places, sources, questions, stories, research log, tasks).")
w(f"Updated: {A.get('updated') or d.get('meta', {}).get('updated', '')}.")
w("")
w(A.get("intro", ""))
w("")
w(A.get("owner", ""))
w("")
w("## How to work")
w("")
for i, x in enumerate(A.get("start", []), 1):
    w(f"{i}. {x}")
w("")
w("## Rules")
w("")
for i, x in enumerate(A.get("rules", []), 1):
    w(f"{i}. {x}")
w("")
w("## The family in brief")
w("")
for x in A.get("family", []):
    w(f"- {x}")
w("")
w("## Spellings to search")
w("")
for x in A.get("spellings", []):
    w(f"- **{x['what']}:** {x['forms']}")
w("")
w("## Tasks")
w("")
w("| Task | Priority | Type | Title |")
w("|---|---|---|---|")
for t in tasks:
    w(f"| {t['id']} | {t['priority']} | {KIND.get(t['kind'], t['kind'])} | {t['title']} |")
for prio in (1, 2, 3):
    group = [t for t in tasks if t.get("priority") == prio]
    if not group:
        continue
    w("")
    w(f"### Priority {prio}{' (do first)' if prio == 1 else ''}")
    for t in group:
        w("")
        w(f"#### {t['id']} · {KIND.get(t['kind'], t['kind'])} · {t['title']}")
        w("")
        if t.get("title_he"):
            w(f"> {t['title_he']}. {t.get('summary_he', '')}")
            w("")
        if t.get("status", "open") != "open":
            w(f"**Status:** {t['status']}")
            w("")
        w(f"**Goal:** {t['goal']}")
        w("")
        if t.get("why"):
            w(f"**Why it matters:** {t['why']}")
            w("")
        c = t.get("contact")
        if c:
            parts = [x for x in (c.get("name"), c.get("email"), c.get("url")) if x]
            w(f"**Contact:** {' · '.join(parts)}" + (f"  \n{c['via']}" if c.get("via") else ""))
            w("")
        if t.get("steps"):
            w("**Steps:**")
            w("")
            for i, x in enumerate(t["steps"], 1):
                w(f"{i}. {x}")
            w("")
        m = t.get("email")
        if m:
            w(f"**Draft email ({LANG.get(m['lang'], m['lang'])}).** Subject: {m['subject']}")
            w("")
            w("```text")
            w(m["body"])
            w("```")
            w("")
        if t.get("approval"):
            w(f"**Ask the owner first:** {t['approval']}")
            w("")
        if t.get("done"):
            w(f"**Done when:** {t['done']}")
            w("")
        rel = []
        if t.get("questions"):
            rel.append("questions " + ", ".join(t["questions"]))
        if t.get("people"):
            rel.append("people " + ", ".join(f"{x} ({pname(x)})" for x in t["people"]))
        if t.get("sources"):
            rel.append("sources " + ", ".join(t["sources"]))
        if rel:
            w("Related: " + "; ".join(rel) + ".")

refq = sorted({q for t in tasks for q in t.get("questions", []) if q in Q}, key=lambda x: int(x[1:]))
if refq:
    w("")
    w("## Open questions referenced by the tasks")
    w("")
    w("Questions phrased with \"your\" are addressed to Sharina: \"your father\" is Joseph Hemi, \"your mother\" is Simha (Allegra), \"your parents\" are Joseph and Simha.")
    w("")
    for q in refq:
        w(f"- **{q}** ({Q[q].get('status', 'open')}): {Q[q].get('text_en') or Q[q].get('text', '')}")
refs = sorted({s for t in tasks for s in t.get("sources", []) if s in S}, key=lambda x: int(x[1:]))
if refs:
    w("")
    w("## Sources referenced by the tasks")
    w("")
    for s in refs:
        x = S[s]
        w(f"- **{s}**: {x.get('title', '')}" + (f" <{x['url']}>" if x.get("url") else ""))
w("")
w("## How to report results")
w("")
w("Send the owner one block per task, with these fields:")
w("")
for x in A.get("report", []):
    w(f"- {x}")
w("")
w("```text")
w("task: A?\ndate: YYYY-MM-DD\naction: searched | email sent | reply received | request submitted | blocked\nwhere: <institution or website, URL>\nquery: <what was searched or asked; spellings tried>\nresult: <what was found, or 'nothing found'>\nfindings:\n  - person: <P-id or 'new person'>\n    fact: <the fact>\n    status: documented | family | guess\n    source: <title; archive; reference or call number; page/row; date; URL>\n    fits: <details that agree>\n    conflicts: <details that disagree>\nfiles: <YYYY-MM-DD_institution_subject.ext>\nnext: <follow-up and date>")
w("```")
w("")
w("_Generated from data.js by tools/build_agent_tasks.py._")

open(os.path.join(ROOT, "agent-tasks.md"), "w", encoding="utf-8").write("\n".join(out) + "\n")
print(f"agent-tasks.md: {len(tasks)} tasks, {len(out)} lines")

# ---------- agent-tasks.html: the same content as a static page ----------
URL_RE = re.compile(r"https?://[^\s<>()\"'&]+[^\s<>()\"'&.,;:]")


def e(t):
    return html.escape(str(t or ""), quote=False)


def link(t):
    return URL_RE.sub(lambda m: f'<a href="{m.group(0)}">{m.group(0)}</a>', e(t))


def he_block(t):
    return f'<div class="he" dir="rtl" lang="he">{e(t)}</div>'


H = []
h = H.append
title = A.get("title", "Research tasks for AI agents")
h('<!doctype html>\n<html lang="en" dir="ltr">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">')
h(f"<title>{e(title)}: Hemy (Hemi) and Shapira family tree</title>")
h('<meta name="description" content="Research tasks, rules and reporting format for AI agents working on the Hemy (Hemi) and Shapira family tree.">')
h('<link rel="alternate" type="text/markdown" href="agent-tasks.md">')
h("""<style>
body{font:16px/1.6 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Arial,sans-serif;color:#2b2620;background:#f7f4ee;margin:0}
main{max-width:980px;margin:0 auto;padding:24px 20px 60px}
h1{font-size:28px;margin:0 0 4px}h2{font-size:21px;margin:34px 0 10px;border-bottom:2px solid #e3dccd;padding-bottom:4px}
h3{font-size:18px;margin:28px 0 8px}h4{font-size:17px;margin:0 0 6px}
a{color:#1f5f8b}p{margin:8px 0}li{margin:4px 0}
.box,.task{background:#fffdf9;border:1px solid #e3dccd;border-radius:12px;padding:14px 18px;margin:12px 0}
.he{direction:rtl;text-align:right;background:#f2ede3;border-radius:8px;padding:7px 11px;margin:6px 0 10px}
.tag{display:inline-block;font-size:12px;font-weight:700;padding:1px 8px;border-radius:6px;background:#f6e8dd;color:#8a4b2d;margin-right:6px}
.tag.p1{background:#8a4b2d;color:#fff}
.mail{border:1px dashed #cdc3af;border-radius:8px;padding:9px 12px;margin:10px 0;background:#fff}
pre{white-space:pre-wrap;word-break:break-word;font:inherit;font-size:15px;margin:6px 0 0}
pre[dir=rtl],div[dir=rtl]{text-align:right}
.appr{color:#a3261b}.muted{color:#6b6358;font-size:14px}
table{border-collapse:collapse;width:100%;background:#fffdf9}th,td{border:1px solid #e3dccd;padding:5px 8px;text-align:left;vertical-align:top}
td[dir=rtl]{text-align:right}
</style>
</head>
<body>
<main>""")
h(f"<h1>{e(title)}</h1>")
h(f'<div class="he" dir="rtl" lang="he"><b>{e(A.get("title_he", ""))}</b><br>{e(A.get("intro_he", ""))}</div>')
h(f"<p>Hemy (Hemi) and Shapira family tree · updated {e(A.get('updated') or d.get('meta', {}).get('updated', ''))}</p>")
h(f"<p>{link(A.get('intro', ''))}</p>")
h(f"<p>{e(A.get('owner', ''))}</p>")
h(f'<p class="muted">Interactive site: <a href="{SITE}">{SITE}</a> (tab "Agent tasks": <a href="index.html#tab=tasks&amp;lang=en">index.html#tab=tasks</a>) · plain text: <a href="agent-tasks.md">agent-tasks.md</a> · all data: <a href="data.js">data.js</a></p>')
h('<h2 id="how">How to work</h2><ol>' + "".join(f"<li>{link(x)}</li>" for x in A.get("start", [])) + "</ol>")
h('<h2 id="rules">Rules</h2><ol>' + "".join(f"<li>{link(x)}</li>" for x in A.get("rules", [])) + "</ol>")
h('<h2 id="family">The family in brief</h2>' + "".join(f"<p>{link(x)}</p>" for x in A.get("family", [])))
h('<h2 id="spellings">Spellings to search</h2><ul>' + "".join(f"<li><b>{e(x['what'])}:</b> {e(x['forms'])}</li>" for x in A.get("spellings", [])) + "</ul>")
h('<h2 id="tasks">Tasks</h2><table><thead><tr><th>Task</th><th>Priority</th><th>Type</th><th>Title</th><th dir="rtl">כותרת</th></tr></thead><tbody>')
for t in sorted(tasks, key=lambda t: (t.get("priority", 3), int(t["id"][1:]))):
    h(f'<tr><td><a href="#{e(t["id"])}">{e(t["id"])}</a></td><td>{e(t["priority"])}</td><td>{e(KIND.get(t["kind"], t["kind"]))}</td><td>{e(t["title"])}</td><td dir="rtl" lang="he">{e(t.get("title_he", ""))}</td></tr>')
h("</tbody></table>")
for prio in (1, 2, 3):
    group = sorted([t for t in tasks if t.get("priority") == prio], key=lambda t: int(t["id"][1:]))
    if not group:
        continue
    h(f"<h3>Priority {prio}{' (do first)' if prio == 1 else ''}</h3>")
    for t in group:
        h(f'<section class="task" id="{e(t["id"])}">')
        h(f'<h4><span class="tag{" p1" if prio == 1 else ""}">{e(t["id"])} · {e(KIND.get(t["kind"], t["kind"]))}</span> {e(t["title"])}</h4>')
        if t.get("title_he"):
            h(f'<div class="he" dir="rtl" lang="he"><b>{e(t["title_he"])}</b><br>{e(t.get("summary_he", ""))}</div>')
        if t.get("status", "open") != "open":
            h(f"<p><b>Status:</b> {e(t['status'])}</p>")
        h(f"<p><b>Goal:</b> {link(t['goal'])}</p>")
        if t.get("why"):
            h(f"<p><b>Why it matters:</b> {link(t['why'])}</p>")
        c = t.get("contact")
        if c:
            parts = [e(c.get("name", ""))]
            if c.get("email"):
                parts.append(f'<a href="mailto:{e(c["email"])}">{e(c["email"])}</a>')
            if c.get("url"):
                parts.append(link(c["url"]))
            h(f"<p><b>Contact:</b> {' · '.join(x for x in parts if x)}" + (f'<br><span class="muted">{link(c["via"])}</span>' if c.get("via") else "") + "</p>")
        if t.get("steps"):
            h("<p><b>Steps:</b></p><ol>" + "".join(f"<li>{link(x)}</li>" for x in t["steps"]) + "</ol>")
        m = t.get("email")
        if m:
            dr = "rtl" if m["lang"] == "he" else "ltr"
            h(f'<div class="mail"><div class="muted">Draft email ({e(LANG.get(m["lang"], m["lang"]))})</div><div dir="{dr}" lang="{e(m["lang"])}"><b>{"נושא:" if dr == "rtl" else "Subject:"}</b> {e(m["subject"])}</div><pre dir="{dr}" lang="{e(m["lang"])}">{e(m["body"])}</pre></div>')
        if t.get("approval"):
            h(f'<p class="appr"><b>Ask the owner first:</b> {e(t["approval"])}</p>')
        if t.get("done"):
            h(f"<p><b>Done when:</b> {e(t['done'])}</p>")
        rel = []
        if t.get("questions"):
            rel.append("questions " + ", ".join(f'<a href="#{e(q)}">{e(q)}</a>' for q in t["questions"]))
        if t.get("people"):
            rel.append("people " + ", ".join(f"{e(x)} ({e(pname(x))})" for x in t["people"]))
        if t.get("sources"):
            rel.append("sources " + ", ".join(f'<a href="#{e(x)}">{e(x)}</a>' for x in t["sources"]))
        if rel:
            h(f'<p class="muted">Related: {"; ".join(rel)}.</p>')
        h("</section>")
if refq:
    h('<h2 id="questions">Open questions referenced by the tasks</h2>')
    h('<p class="muted">Questions phrased with "your" are addressed to Sharina: "your father" is Joseph Hemi, "your mother" is Simha (Allegra), "your parents" are Joseph and Simha.</p><ul>')
    for q in refq:
        h(f'<li id="{e(q)}"><b>{e(q)}</b> ({e(Q[q].get("status", "open"))}): {e(Q[q].get("text_en") or Q[q].get("text", ""))}</li>')
    h("</ul>")
if refs:
    h('<h2 id="sources">Sources referenced by the tasks</h2><ul>')
    for x_id in refs:
        x = S[x_id]
        h(f'<li id="{e(x_id)}"><b>{e(x_id)}</b>: {e(x.get("title", ""))}' + (f' · {link(x["url"])}' if x.get("url") else "") + "</li>")
    h("</ul>")
h('<h2 id="report">How to report results</h2><p>Send the owner one block per task, with these fields:</p><ul>' + "".join(f"<li>{link(x)}</li>" for x in A.get("report", [])) + "</ul>")
h("<pre>task: A?\ndate: YYYY-MM-DD\naction: searched | email sent | reply received | request submitted | blocked\nwhere: &lt;institution or website, URL&gt;\nquery: &lt;what was searched or asked; spellings tried&gt;\nresult: &lt;what was found, or 'nothing found'&gt;\nfindings:\n  - person: &lt;P-id or 'new person'&gt;\n    fact: &lt;the fact&gt;\n    status: documented | family | guess\n    source: &lt;title; archive; reference or call number; page/row; date; URL&gt;\n    fits: &lt;details that agree&gt;\n    conflicts: &lt;details that disagree&gt;\nfiles: &lt;YYYY-MM-DD_institution_subject.ext&gt;\nnext: &lt;follow-up and date&gt;</pre>")
h('<p class="muted">Generated from data.js by tools/build_agent_tasks.py.</p>\n</main>\n</body>\n</html>')
open(os.path.join(ROOT, "agent-tasks.html"), "w", encoding="utf-8").write("\n".join(H) + "\n")
print(f"agent-tasks.html: {len(tasks)} tasks")
