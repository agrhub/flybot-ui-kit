# SPDX-License-Identifier: Apache-2.0
"""uicheck: the UI rules of an item (docs/UI.md, PLAN §6 "UI"): the AgrHub kit vendored as built, no hard-coded colours,
an accessibility audit without serious/critical findings, screenshots in light and dark.

Used by tools/sync-ui (copy/--check), tools/lint-ui and tools/make-media --check. Pure Python 3, no dependencies.
"""
import filecmp
import hashlib
import json
import os
import re
import shutil

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.realpath(__file__))))
KIT_DIST = os.path.join(ROOT, "ui-kit", "dist")
KIT_FILES = ("agrhub-ui.js", "agrhub-ui.css", "BUILD.json", "LICENSES.md")
VENDOR = os.path.join("web", "vendor", "agrhub-ui")
AUDIT = os.path.join("docs", "screenshots", "ui-audit.json")
OLD_VUE = os.path.join("web", "vendor", "vue.esm-browser.prod.js")
# the UI audit helper of the Playwright tests: a copy in ITEM/e2e/ (an item is built and tested outside this repo too)
AUDIT_JS = os.path.join(ROOT, "tools", "lib", "ui-audit.js")
E2E_AUDIT = os.path.join("e2e", "ui-audit.js")

# ------------------------------------------------------------------ the kit in an item

def web_dir(item):
    d = os.path.join(item, "web")
    return d if os.path.isdir(d) else None


def uses_kit(item):
    return os.path.isdir(os.path.join(item, VENDOR))


def sync(item):
    """copy ui-kit/dist into ITEM/web/vendor/agrhub-ui (replacing it); drops the old vendored Vue"""
    if not web_dir(item):
        raise SystemExit("%s has no web/ folder: no UI to sync" % item)
    for f in KIT_FILES:
        if not os.path.isfile(os.path.join(KIT_DIST, f)):
            raise SystemExit("ui-kit/dist/%s is missing: run ui-kit/build.sh" % f)
    dest = os.path.join(item, VENDOR)
    shutil.rmtree(dest, ignore_errors=True)
    os.makedirs(dest)
    for f in KIT_FILES:
        shutil.copyfile(os.path.join(KIT_DIST, f), os.path.join(dest, f))
    old = os.path.join(item, OLD_VUE)
    if os.path.isfile(old):
        os.remove(old)
    if os.path.isdir(os.path.join(item, "e2e")):
        shutil.copyfile(AUDIT_JS, os.path.join(item, E2E_AUDIT))
    return dest


def sync_problems(item):
    """what makes the item's copy of the kit differ from ui-kit/dist, or the pages not load it"""
    out = []
    dest = os.path.join(item, VENDOR)
    if not os.path.isdir(dest):
        return ["no web/vendor/agrhub-ui (run tools/sync-ui %s)" % os.path.relpath(item, ROOT)]
    for f in KIT_FILES:
        a, b = os.path.join(KIT_DIST, f), os.path.join(dest, f)
        if not os.path.isfile(b):
            out.append("web/vendor/agrhub-ui/%s missing" % f)
        elif os.path.isfile(a) and not filecmp.cmp(a, b, shallow=False):
            out.append("web/vendor/agrhub-ui/%s differs from ui-kit/dist (run tools/sync-ui)" % f)
    if os.path.isdir(os.path.join(item, "e2e")):
        e = os.path.join(item, E2E_AUDIT)
        if not os.path.isfile(e) or not filecmp.cmp(AUDIT_JS, e, shallow=False):
            out.append("e2e/ui-audit.js is missing or differs from tools/lib/ui-audit.js (run tools/sync-ui)")
    extra = sorted(set(os.listdir(dest)) - set(KIT_FILES))
    if extra:
        out.append("web/vendor/agrhub-ui has files the kit does not: " + ", ".join(extra))
    if os.path.isfile(os.path.join(item, OLD_VUE)):
        out.append("web/vendor/vue.esm-browser.prod.js is still there (the kit bundles Vue: delete it)")
    web = os.path.join(item, "web")
    pages = [f for f in os.listdir(web) if f.endswith(".html")]
    for p in pages:
        html = open(os.path.join(web, p), encoding="utf-8").read()
        if "vendor/agrhub-ui/agrhub-ui.css" not in html:
            out.append("web/%s does not load vendor/agrhub-ui/agrhub-ui.css" % p)
    for f in sorted(os.listdir(web)):
        if f.endswith(".js"):
            js = open(os.path.join(web, f), encoding="utf-8").read()
            if "vue.esm-browser" in js:
                out.append("web/%s imports the old vendored Vue (import from ./vendor/agrhub-ui/agrhub-ui.js)" % f)
    lic = os.path.join(item, "LICENSES.md")
    if os.path.isfile(lic) and "agrhub-ui" not in open(lic, encoding="utf-8").read():
        out.append("LICENSES.md does not list the AgrHub UI kit (web/vendor/agrhub-ui, its LICENSES.md)")
    return out

# ------------------------------------------------------------------ colours

HEX = re.compile(r"(?<![\w&/-])#(?:[0-9a-fA-F]{3,4}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})\b")
FUNC = re.compile(r"\b(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch)\(\s*[\d.]")
NAMED = re.compile(r"(?:color|background(?:-color)?|border(?:-[a-z]+)?-color|border|fill|stroke|outline(?:-color)?)\s*:\s*[^;'\"}]*\b"
                   r"(white|black|red|green|blue|yellow|orange|purple|gray|grey|pink|navy|teal|silver|maroon|lime|aqua|fuchsia|olive)\b", re.I)
OLD_TOKENS = re.compile(r"--sos-|--glass|streamos\.theme|backdrop-filter|linear-gradient|radial-gradient")
ALLOW = "lint-ui: allow"
# the one place a colour literal belongs: the item's brand, given to createItemApp / createPublicApp
BRAND = re.compile(r"\bbrand\s*:\s*'#[0-9a-fA-F]{6}'")



def colour_findings(item):
    """[(file, line, text, why)] of hard-coded colours and old StreamOS glass tokens in web/ (not vendor/)"""
    web = web_dir(item)
    if not web:
        return []
    out = []
    for dirpath, dirs, files in os.walk(web):
        dirs[:] = [d for d in dirs if d != "vendor"]
        for f in sorted(files):
            if not f.endswith((".css", ".js", ".html", ".vue", ".mjs")):
                continue
            path = os.path.join(dirpath, f)
            rel = os.path.relpath(path, item)
            in_block = False
            for n, line in enumerate(open(path, encoding="utf-8", errors="replace"), 1):
                if ALLOW in line:
                    continue
                code = BRAND.sub("", line)
                # drop comments: /* */ (css, js), // (js), <!-- --> (html)
                if in_block:
                    if "*/" in code:
                        code = code.split("*/", 1)[1]
                        in_block = False
                    else:
                        continue
                code = re.sub(r"/\*.*?\*/", "", code)
                if "/*" in code:
                    code, in_block = code.split("/*", 1)[0], True
                code = re.sub(r"<!--.*?-->", "", code)
                if not f.endswith(".css"):
                    code = re.sub(r"(^|[\s;,{(])//.*$", r"\1", code)
                for rx, why in ((OLD_TOKENS, "old StreamOS style (glass tokens, gradients, streamos.theme)"), (HEX, "hex colour"), (FUNC, "colour function"), (NAMED, "named colour")):
                    m = rx.search(code)
                    if m:
                        out.append((rel, n, line.strip()[:120], why + " " + m.group(0)))
                        break
    return out

# ------------------------------------------------------------------ audit + screenshots

def audit_problems(item):
    """docs/screenshots/ui-audit.json (written by tools/lib/ui-audit.js from the item's Playwright run): pages in light
    and dark, no serious or critical axe-core finding, the screenshots it names exist"""
    path = os.path.join(item, AUDIT)
    if not os.path.isfile(path):
        return ["no %s: run the Playwright tests on the App Host (host-test.sh); they call tools/lib/ui-audit.js" % AUDIT]
    try:
        data = json.load(open(path, encoding="utf-8"))
    except ValueError as e:
        return ["%s: %s" % (AUDIT, e)]
    pages = data.get("pages") or []
    out = []
    themes = {p.get("theme") for p in pages}
    for t in ("light", "dark"):
        if t not in themes:
            out.append("no page audited in %s theme" % t)
    langs = {p.get("lang") for p in pages}
    for l in ("vi", "en"):
        if l not in langs:
            out.append("no page audited in %s" % l)
    for p in pages:
        bad = [v for v in p.get("violations", []) if v.get("impact") in ("serious", "critical")]
        if bad:
            out.append("%s (%s, %s, %s): %s" % (p.get("name"), p.get("theme"), p.get("viewport"), p.get("lang"),
                                                ", ".join("%s %s" % (v["impact"], v["id"]) for v in bad)))
        shot = p.get("screenshot")
        if shot and not os.path.isfile(os.path.join(item, "docs", "screenshots", shot)):
            out.append("screenshot %s named by the audit is missing" % shot)
    return out


def check(item):
    """[(check, verdict, detail)] for make-media --check; an item without web/ is skipped, one not migrated yet warns"""
    if not web_dir(item):
        return [("ui", "skipped", "no web/ page")]
    if not uses_kit(item):
        return [("ui", "warn", "not on the AgrHub UI kit yet (docs/UI.md, migration recipe)")]
    res = []
    p = sync_problems(item)
    res.append(("ui-kit", "fail" if p else "pass", "; ".join(p) or "web/vendor/agrhub-ui is ui-kit/dist " + kit_version()))
    c = colour_findings(item)
    res.append(("ui-colours", "fail" if c else "pass", ("%d hard-coded colours, first %s:%d %s" % (len(c), c[0][0], c[0][1], c[0][3])) if c else "colours only through tokens"))
    a = audit_problems(item)
    res.append(("ui-audit", "fail" if a else "pass", "; ".join(a[:4]) or "axe-core: no serious/critical; light + dark, vi + en screenshots"))
    return res


def kit_version():
    try:
        b = json.load(open(os.path.join(KIT_DIST, "BUILD.json")))
        return "%s (kit %s)" % (b["version"], b["kit"]["ref"])
    except (OSError, ValueError, KeyError):
        return "?"


def sha256(path):
    return hashlib.sha256(open(path, "rb").read()).hexdigest()
