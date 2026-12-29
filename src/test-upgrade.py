"""Exercise the published pre-React pages and migrate in-place in a disposable browser."""
import subprocess
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread
from urllib.parse import urlsplit

from playwright.sync_api import expect, sync_playwright

SITE = Path(__file__).resolve().parents[1]
BEFORE = "b95ed8a47f7f90d041d89989908b02af363f8598"


class LocalHandler(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


def upgrade(browser, base):
    page = browser.new_page(viewport={"width": 1366, "height": 850})
    page.set_default_timeout(7000)
    errors = []
    page.on("pageerror", lambda error: errors.append(error.message))
    page.on("dialog", lambda dialog: dialog.accept())

    # Serve v1 and the current release at the same origin. Block cloud sign-in.
    before = True

    def serve(route):
        path = urlsplit(route.request.url).path.lstrip("/") or "index.html"
        if path == "js/cloud.js":
            return route.fulfill(body="", content_type="application/javascript")
        if before and (path.endswith(".html") or path.startswith("js/")):
            data = subprocess.check_output(["git", "show", f"{BEFORE}:{path}"], cwd=SITE)
            mime = "text/html" if path.endswith(".html") else "application/javascript"
            return route.fulfill(body=data, content_type=mime)
        return route.continue_()

    page.route("**/*", serve)
    page.route('https://firestore.googleapis.com/**',lambda r:r.abort())
    loc = page.locator

    def click(selector):
        loc(selector).first.click()

    def visit(path):
        page.goto(base + path)

    def saved():
        return page.evaluate("Object.fromEntries(Object.entries(localStorage))")

    visit("cs114.html#0/2")
    loc("#page textarea").first.fill("Bài Máy học từ 1.0")
    click("#cs-save")
    click(".u-mode")
    visit("ec229.html")
    click(".chapter")
    click("details.topic summary")
    click('[data-a="learn 0"]')
    click('[data-a="mark n0"]')
    visit("is336.html#page/6")
    click('button[onclick="begin(0)"]')
    click("input[type=radio]")
    erp_end = page.evaluate("S.live.end")
    visit("ec312.html")
    click(".u-entry .ib")
    visit("ec213.html")
    click("#rows .btn")
    click("#dlg .primary")
    click(".opt")
    click(".question [aria-pressed].flexlabel")
    page.evaluate("go(35)")
    loc("textarea").first.fill("Nháp CRM từ 1.0")
    crm_end = page.evaluate("cur.end")
    visit("")
    expect(loc("#running .live")).to_have_count(2)
    click("#layout")
    old = saved()
    visit("#tien-do")
    expect(loc(".record")).to_have_count(5)
    old_stats = loc(".record").all_inner_texts()
    visit("#da-luu")
    expect(loc(".result")).to_have_count(4)
    old_links = loc(".result").evaluate_all("els => els.map(el=>el.href)")

    before = False
    page.reload()
    expect(loc(".result")).to_have_count(4)
    assert [link.replace("ec213.html#", "ec213.html?archive=1#") for link in old_links] == loc(".result").evaluate_all("els => els.map(el=>el.href)")
    expect(loc("html.dark")).to_have_count(1)
    assert saved() == old, "Opening the new hub changed persisted data"
    visit("#tien-do")
    expect(loc(".record")).to_have_count(6)
    assert old_stats == loc('.record:not([data-id="EC204"])').all_inner_texts()
    expect(loc('.record[data-id="EC204"]')).to_contain_text("0 / 23")
    visit("#chon-mon")
    expect(loc("#layout")).to_have_attribute("aria-pressed", "false")
    expect(loc("#running .live")).to_have_count(2)
    click('.live[href*="ec213"]')
    expect(loc("textarea").first).to_have_value("Nháp CRM từ 1.0")
    assert page.evaluate("JSON.parse(localStorage.getItem('ec213.crm.study.1')).active.exam0.end") == crm_end
    visit("is336.html#page/6")
    loc("input[type=radio]:checked").first.wait_for()
    assert page.evaluate("JSON.parse(localStorage.getItem('IS336-full-24')).live.end") == erp_end
    visit("cs114.html#0/2")
    expect(loc("#page textarea").first).to_have_value("Bài Máy học từ 1.0")
    expect(loc("#cs-save")).to_have_attribute("aria-pressed", "true")
    visit("ec312.html#saved")
    click(".pLink")
    loc('[data-act="start:0"]').first.wait_for()
    page.go_back()
    click(".u-entry .ib")
    expect(loc(".u-entry")).to_have_count(0)
    expect(loc(".empty")).to_be_visible()
    assert not errors, errors
    page.close()
    print("v1 -> v2 passed for all five subjects, saved links, stats, theme, layout and deadlines")


if __name__ == "__main__":
    handler = partial(LocalHandler, directory=str(SITE))
    ThreadingHTTPServer.request_queue_size = 64
    with ThreadingHTTPServer(("127.0.0.1", 0), handler) as server, sync_playwright() as pw:
        Thread(target=server.serve_forever, daemon=True).start()
        browser = pw.chromium.launch(channel="chrome")
        try:
            upgrade(browser, f"http://127.0.0.1:{server.server_port}/")
        finally:
            browser.close()
            server.shutdown()
