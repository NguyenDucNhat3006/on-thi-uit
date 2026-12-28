"""Local CRM 75-minute exam, editable tables and scoring. No production traffic."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread

from playwright.sync_api import sync_playwright, expect


class LocalHandler(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


def check(b,w):
    ctx=b.new_context(viewport={'width':w,'height':830},is_mobile=w<500,has_touch=w<500)
    p=ctx.new_page()
    p.set_default_timeout(6800)
    p.route('**/js/cloud.js*',lambda r:r.fulfill(body='',content_type='application/javascript'))
    errors=[]
    p.on('pageerror',lambda e:errors.append(e.message[:180]))
    p.on('dialog',lambda d:d.accept())
    l=p.locator
    p.route('https://firestore.googleapis.com/**',lambda r:r.abort())
    key='ec213.crm.final.75.v1'
    def go(route):
        p.goto(url+'ec213.html#'+route)
    def data():
        return p.evaluate('k=>JSON.parse(localStorage[k])',key)
    go("home")
    l("#rows .btn").first.click()
    l("#dlg .primary").click()
    expect(l("#side .square")).to_have_count(32)
    run=data()["active"]["exam0"]
    assert run["minutes"]==75 and len(run["ids"])==32 and run["ids"][-2:]==[180,181]
    l('#side [aria-label="Câu 31"]').click()
    cell=l(".matrix.editable textarea").first
    cell.fill("Nội dung trong bảng")
    l('#side [aria-label="Câu 32"]').click()
    l("#essay").fill("Tự luận CRM")
    p.evaluate("""k=>{const d=JSON.parse(localStorage[k]);const s=d.active.exam0;
    for(const i of s.ids.slice(0,30))s.answers[i]=0;localStorage[k]=JSON.stringify(d)}""",key)
    p.reload()
    expect(l("#essay")).to_have_value("Tự luận CRM")
    l('#side [aria-label^="Câu 31"]').click()
    expect(cell).to_have_value("Nội dung trong bảng")
    assert p.evaluate("document.documentElement.scrollWidth")<=w
    l("#side .primary").first.click()
    l("#dlg .primary").click()
    expect(l("h1.blue")).to_contain_text("5 / 5")
    l(".notice .btn.primary").first.click()
    for n in [6,4]:
        expect(l(".check input")).to_have_count(n)
        for x in l(".check input").all():
            x.check()
        l(".explain .primary").click()
    expect(l("h1.blue")).to_contain_text("10 / 10")
    assert data()["done"][0]["tables"]["180"][0][0]=="Nội dung trong bảng"
    go("note")
    l('.paperNotes').wait_for()
    assert p.evaluate("document.documentElement.scrollWidth")<=w
    go("license")
    expect(l("body")).to_contain_text("CRM")
    assert p.evaluate("document.documentElement.scrollWidth")<=w
    assert not errors,errors
    print(w,"CRM 75 min, table draft, 5 + 3 + 2 grading, A4 and licensing OK")
    ctx.close()


if __name__ == '__main__':
    site=Path(__file__).resolve().parent.parent
    serve=partial(LocalHandler,directory=str(site))
    ThreadingHTTPServer.request_queue_size=64
    with ThreadingHTTPServer(('127.0.0.1',0),serve) as server, sync_playwright() as pw:
        url='http://127.0.0.1:'+str(server.server_port)+'/'
        Thread(target=server.serve_forever,daemon=True).start()
        browser=pw.chromium.launch(channel='chrome')
        try:
            for width in (1366,390):
                check(browser,width)
        finally:
            browser.close()
            server.shutdown()
