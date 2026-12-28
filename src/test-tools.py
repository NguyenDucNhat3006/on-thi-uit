"""Verify the learning tools and progress created before the React migration. No real accounts or cloud requests."""
import io
import json
import subprocess
import zipfile
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread
from urllib.parse import urlsplit

from playwright.sync_api import expect, sync_playwright

ROOT = Path(__file__).resolve().parents[1]
VERSION = "fe935d4665e07dad3be52b1bd87eec399694e195"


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

    def press(label):
        p.get_by_role("button", name=label, exact=True).first.click()

    def crc():
        return data("ec213.crm.study.1")

    def law():
        return data("ec229-r11-study-v1")

    def erp():
        return data("IS336-full-24")

    def design():
        return data("ec312.r12.final.3")

    # Write with the old application, then open exactly the same keys with React.
    visit("ec213.html#card/0/0")
    press("Đánh dấu thuộc")
    visit("ec213.html#situations/0")
    for question in l("section.panel > .topgap").all():
        question.locator("button").first.click()
    previous = crc()["situations"]["0"]
    visit("ec229.html#study/1/0")
    click('[data-a="learn 0"]')
    click('[data-a="mark n0"]')
    visit("ec229.html#math/0")
    l("#number").fill("200")
    press("Kiểm tra")
    visit("is336.html#essay/0")
    l("details.essay textarea").first.fill("Ôn câu 1 <ERP>")
    visit("is336.html#case/1")
    l("textarea").fill("Tình huống số 2")
    visit("is336.html#book/3")
    press("Đã nhớ")
    term = erp()["known"]
    visit("ec312.html#study/p0-0")
    l("textarea").first.fill("Kiến trúc & kết nối")
    click('[data-act="mark:p0-0"]')
    click('[data-act="solve"]')
    click('[data-act="rate:2"]')
    before = False

    visit("ec213.html?archive=1#card/0/0")
    expect(p.get_by_text("Đã thuộc", exact=True)).to_be_visible()
    click(".card")
    expect(l(".card strong")).to_have_class("back")
    p.keyboard.press("ArrowRight")
    expect(l(".slim .between b").last).to_have_text("Thẻ 2 / 45")
    press("Đánh dấu thuộc")
    assert crc()["known"] == [0, 1]
    visit("ec213.html?archive=1#situations/0")
    expect(l(".slim .muted").last).to_contain_text("1/4")
    for question in l("section.panel > .topgap").all():
        question.locator("button").last.click()
    assert crc()["situations"]["0"] == max(previous, 4 - previous)
    visit("ec213.html?archive=1#pairs/0")
    terms = json.loads((ROOT / "app/content/ec213-archive.json").read_text("utf8"))["sets"][0]
    for word, definition in terms[1:]:
        press(word)
        press(definition)
    assert crc()["pairs"]["0"] == 5
    press("Công thức")
    expect(l(".formula")).to_have_count(10)
    print("CRM cards, best scores, pairs and formulas OK")

    visit("ec229.html#saved")
    expect(l("#note0")).to_be_visible()
    click("#note0 summary")
    expect(l('[data-a="learn 0"]')).to_have_text("Đã nhớ")
    assert law()["math"]["0"]
    p.keyboard.press("Control+k")
    l("#query").fill("thue")
    click("#matches button")
    expect(l("details.topic[open]")).to_have_count(1)
    click('[data-a="expand"]')
    assert l("details.topic[open]").count() == l("details.topic").count()
    visit("ec229.html#math/1")
    l("#number").fill("1234,5")
    press("Kiểm tra")
    expect(l("#solution .bad")).to_be_visible()
    assert not law()["math"]["1"]
    p.evaluate("window.print=()=>window.dispatchEvent(new Event('beforeprint'))")
    for key, total in (("notes", 8), ("tax", 4), ("exams", 12), ("keys", 12)):
        click('[data-a="prints"]')
        click('[data-a="print '+key+'"]')
        expect(l("#paper section.sheet")).to_have_count(total)
        p.evaluate("window.dispatchEvent(new Event('afterprint'))")
        expect(l("#paper section")).to_have_count(0)
    print("Law notes, bookmarks, search, calculations and four print layouts OK")

    visit("is336.html#essay/0")
    expect(l("details.essay textarea").first).to_have_value("Ôn câu 1 <ERP>")
    l("input[placeholder^='Tìm theo']").fill("3")
    expect(l("details.essay:visible")).to_have_count(1)
    visit("is336.html#case/1")
    expect(l("textarea")).to_have_value("Tình huống số 2")
    click("#app details summary")
    click("input[type=checkbox]")
    expect(l("#grade")).to_have_text("0.5 / 3")
    visit("is336.html#book/3")
    assert erp()["known"] == term
    press("Chỉ học thẻ chưa nhớ")
    press("Đã nhớ")
    assert len(erp()["known"]) == 2
    visit("is336.html#page/3")
    press("Luyện 18 bút toán")
    l("#debit").select_option("2")
    l("#credit").select_option("11")
    press("Đối chiếu")
    expect(l("#reply .good")).to_be_visible()
    press("Tất cả dạng")
    press("AVCO sau nhập")
    l("#res").fill("0")
    l("#res").press("Enter")
    expect(l("#reply .bad")).to_be_visible()
    visit("is336.html#page/4")
    click("#app .tile")
    click("#diagram")
    expect(l("#diagram")).to_have_css("width", "1940px")
    press("P04")
    expect(l("#reply .good")).to_be_visible()
    press("Chọn dạng")
    click("#app .opts button")
    click("#app .opts button")
    expect(l("#app article p button")).to_have_count(1)
    press("Đối chiếu")
    expect(l("#reply .bad")).to_be_visible()
    print("ERP essays, saved cards, accounting, calculations, diagrams and ordering OK")

    visit("ec312.html#saved")
    click('[href="#study/p0-0"]')
    expect(l("textarea").first).to_have_value("Kiến trúc & kết nối")
    assert design()["done"]["p0-0"] == 2
    click('[data-act="solve"]')
    expect(l(".fig img")).to_be_visible()
    assert l(".fig img").evaluate("async img=>{await img.decode();return img.naturalWidth>0}")
    click('[data-act="zoom:p0-0"]')
    expect(l(".pan img")).to_be_visible()
    p.keyboard.press("Escape")
    click('[data-act="rate:1"]')
    assert design()["done"]["p0-0"] == 1
    visit("ec312.html#learn")
    expect(l("#found .qrow")).to_have_count(129)
    l("#search").fill("ban le")
    expect(l("#found .qrow").first).to_be_visible()
    click('[data-act="topic:mine"]')
    expect(l("#found .qrow")).to_have_count(22)
    visit("ec312.html#aid")
    expect(l(".a4")).to_have_count(4)
    p.evaluate("window.print=()=>{}")
    click('[data-act="aidprint"]')
    expect(l("#print .a4")).to_have_count(4)
    visit("ec312.html#paper/0")
    click('[data-act="practice:0,1"]')
    expect(l("textarea").first).to_be_visible()
    assert p.url.endswith("#study/p0-1")
    print("Design drafts, ratings, solved diagrams, filters, A4 and practice links OK")

    for name in ("index","cs114","ec213","is336","ec229","ec312"):
        visit(name + ".html")
        assert l("link[rel=icon]").get_attribute("href") == "assets/uit-book.svg"
        logo = l("header img[src='assets/uit-book.svg']")
        expect(logo).to_be_visible()
        assert logo.evaluate("async img=>{await img.decode();return img.naturalWidth>0}")
        assert not l("[onclick],[oninput],[onchange]").count()
    assert not errors, errors
    p.close()
    print("All six pages use the same logo and no inline event handlers")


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
