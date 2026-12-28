"""Open actual v2.0 attempts in the React exam UI. No real accounts or cloud requests."""
import io
import subprocess
import zipfile
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread
from urllib.parse import urlsplit

from playwright.sync_api import expect, sync_playwright

ROOT = Path(__file__).resolve().parents[1]
VERSION = "55ffba4d8c5b2c556b7690a3bf0916e3a0e93d90"


class Local(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


def check(browser, base):
    archive = subprocess.check_output(
        ["git", "archive", "--format=zip", VERSION, "ui", "*.html", "js", "css"], cwd=ROOT
    )
    old = zipfile.ZipFile(io.BytesIO(archive))
    before = True

    def serve(route):
        path = urlsplit(route.request.url).path.lstrip("/") or "index.html"
        if path == "js/cloud.js" or not route.request.url.startswith(base):
            return route.fulfill(body="", content_type="application/javascript")
        if before and path in old.namelist():
            mime = {".html": "text/html", ".js": "application/javascript", ".css": "text/css"}
            return route.fulfill(body=old.read(path), content_type=mime[Path(path).suffix])
        return route.continue_()

    p = browser.new_page(viewport={"width": 1366, "height": 850})
    p.set_default_timeout(7500)
    p.route("**/*", serve)
    p.route('https://firestore.googleapis.com/**',lambda r:r.abort())
    p.on("dialog", lambda dialog: dialog.accept())
    errors = []
    p.on("pageerror", lambda error: errors.append(error.message))
    l = p.locator

    def visit(path):
        p.goto(base + path)

    def click(selector):
        l(selector).first.click()

    def data(key):
        return p.evaluate("(k)=>JSON.parse(localStorage.getItem(k))", key)

    def deadlines():
        return [
            data("ec229-r11-study-v1")["runs"]["0"]["due"],
            data("IS336-full-24")["live"]["end"],
            data("ec312.r12.final.3")["exam"]["0"]["end"],
            data("ec213.crm.study.1")["active"]["exam0"]["end"],
        ]

    visit("ec229.html#practice/quiz")
    click('[data-a^="start quiz"]')
    click(".opt")
    law_path = urlsplit(p.url).fragment
    visit("ec229.html#exams")
    click('[data-a="begin 0"]')
    l("#e0-0").fill("Bài luật <chưa nộp>")
    visit("is336.html#page/6")
    l("#split").select_option("0")
    click('[onclick="begin(0)"]')
    click("input[type=radio]")
    click('[onclick^="flag("]')
    click("#map button:last-child")
    l("textarea").fill("Tình huống tổng hợp")
    erp = data("IS336-full-24")["live"]

    visit("ec312.html#paper/0")
    click('[data-act="start:0"]')
    click('[data-act="pos:2"]')
    l("textarea").fill("Ghi chú lớp sản phẩm")
    click('[data-act^="board:"]')
    canvas = l("#board")
    canvas.wait_for()
    box = canvas.bounding_box()
    p.mouse.move(box["x"] + 30, box["y"] + 30)
    p.mouse.down()
    p.mouse.move(box["x"] + 160, box["y"] + 120, steps=8)
    p.mouse.up()
    click('[data-act="close"]')
    ink = "ec312.r12.final.3.x0-2"
    drawing = data(ink)
    assert len(drawing) == 1

    visit("ec213.html")
    click("#rows .btn")
    l("#minutes").select_option("90")
    click("#dlg .primary")
    click(".opt")
    click(".question [aria-pressed].flexlabel")
    click('#side [aria-label="Câu 36"]')
    l("#essay").fill("Bài CRM từ bản 2.0")
    crm = data("ec213.crm.study.1")["active"]["exam0"]
    ends = deadlines()
    before = False
    visit("")
    expect(l("#running a")).to_have_count(4)
    visit("ec229.html#" + law_path)
    expect(l(".opt:disabled").first).to_be_visible()
    click('[data-a="advance"]')
    expect(l(".box .line b").first).to_contain_text("Câu 2")
    visit("ec229.html#exam/0")
    expect(l("#e0-0")).to_have_value("Bài luật <chưa nộp>")
    visit("is336.html#page/6")
    expect(l("textarea")).to_have_value("Tình huống tổng hợp")
    assert data("IS336-full-24")["live"] == erp
    click("#map button")
    expect(l("input[type=radio]").first).to_be_checked()
    expect(l("#map .flag")).to_have_count(1)

    visit("ec312.html#run/0")
    expect(l("textarea")).to_have_value("Ghi chú lớp sản phẩm")
    click('[data-act^="board:"]')
    canvas.wait_for()
    assert data(ink) == drawing
    assert canvas.evaluate("c=>c.getContext('2d').getImageData(0,0,c.width,c.height).data.some(x=>x)")
    click("#undo")
    assert data(ink) == []
    click("#redo")
    assert data(ink) == drawing
    click('[data-tool="label"]')
    l("#caption").fill("Product")
    canvas.click()
    assert data(ink)[-1][-1] == "Product"
    click('[data-act="close"]')
    visit("ec213.html#resume/exam0")
    expect(l("#essay")).to_have_value("Bài CRM từ bản 2.0")
    assert data("ec213.crm.study.1")["active"]["exam0"] == crm
    assert deadlines() == ends
    print("Previous shuffled options, flags, four deadlines, draft text and canvas restored")

    click("#side .primary")
    click("#dlg .primary")
    click(".notice .btn.primary")
    click(".check input")
    click(".explain .primary")
    expect(l(".kpi")).to_be_visible()
    assert len(data("ec213.crm.study.1")["done"][0]["rubric"]["210"]) == 1
    visit("ec229.html#exam/0")
    click('[data-a="submit"]')
    click('[data-a="finish"]')
    click('[data-a="score 0 2"]')
    expect(l("#points")).to_contain_text("2/18")
    expect(l("#e0-0")).to_have_attribute("readonly", "")
    visit("is336.html#page/6")
    click('[data-erp="finish"]')
    click("input[type=checkbox]")
    assert data("IS336-full-24")["history"][0]["checked"]
    visit("ec312.html#run/0")
    click('[data-act="submit"]')
    click('[data-act="confirm"]')
    click('[data-act="pos:2"]')
    click('[data-act^="see:"]')
    expect(l("#board")).to_be_visible()
    expect(l("#undo")).to_have_count(0)
    click('[data-act="close"]')
    click('[data-tick="8"]')
    click('[data-act="score"]')
    assert data("ec312.r12.final.3")["exam"]["0"]["scored"]
    assert len(data(ink)) == 2
    print("Four submissions, grading, saved result and read-only drawing OK")

    # Advancing the browser clock also exercises returning to an expired attempt.
    for path, start, ready, result in [
        ("ec229.html#exams", '[data-a="begin 1"]', "#time", "#points"),
        ("is336.html#page/6", '[data-paper="4"]', "#map", "#points"),
        ("ec312.html#paper/1", '[data-act="start:1"]', "#timer", ".grading"),
        ("ec213.html#exam/1", "#dlg .primary", "#time", ".kpi"),
    ]:
        visit(path)
        click(start)
        l(ready).first.wait_for()
        p.evaluate("() => {const now=Date.now();Date.now=()=>now+8000000}")
        l(result).first.wait_for()
    assert data("ec213.crm.final.75.v1")["done"][0]["auto"]
    assert data("IS336-full-24")["history"][0]["auto"]
    assert data("ec312.r12.final.3")["exam"]["1"]["expired"]
    law = data("ec229-r11-study-v1")["runs"]["1"]
    assert law["end"] == law["due"]
    assert not errors, errors
    print("All four timers auto-submit and preserve previous attempts")
    p.close()


if __name__ == "__main__":
    ThreadingHTTPServer.request_queue_size = 64
    handler = partial(Local, directory=str(ROOT))
    with ThreadingHTTPServer(("127.0.0.1", 0), handler) as server, sync_playwright() as pw:
        Thread(target=server.serve_forever, daemon=True).start()
        browser = pw.chromium.launch(channel="chrome")
        try:
            check(browser, f"http://127.0.0.1:{server.server_port}/")
        finally:
            browser.close()
            server.shutdown()
