#!/usr/bin/env python3
"""Write agent-tasks.md, the plain-text copy of the site's "Agent tasks" tab, from data.js
(window.FAMILY.agent and window.FAMILY.tasks). Run after every change to the tasks:
    python3 tools/build_agent_tasks.py
"""
import json
import os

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
w(f"Site: {SITE} (Hebrew and English). The same content is on the site's \"Agent tasks\" tab: {SITE}#tab=tasks&lang=en")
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
