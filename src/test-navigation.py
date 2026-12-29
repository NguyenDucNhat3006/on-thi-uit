"""Local Back/Forward smoke tests. No sign-in or production database traffic."""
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
    p.route('https://firestore.googleapis.com/**',lambda r:r.abort())
    p.set_default_timeout(6800)
    p.route('**/js/cloud.js*',lambda r:r.fulfill(body='',content_type='application/javascript'))
    errors=[]
    p.on('pageerror',lambda e:errors.append(e.message[:180]))
    p.on('dialog',lambda d:d.accept())
    l=p.locator
    def click(s):
        l(s).first.click();p.wait_for_timeout(100)
    def back(s):
        p.go_back();l(s).first.wait_for(state='visible')
    def forward(s):
        p.go_forward();l(s).first.wait_for(state='visible')
    def h():return p.evaluate("location.hash")
    def count():return p.evaluate('history.length')
    def progress(key):
        return p.evaluate("(key) => JSON.parse(localStorage.getItem(key))",key)
    def crm():
        return progress("ec213.crm.final.75.v1")
    def erp():
        return progress("IS336-full-24")
    def pick(code):
        p.goto(url)
        click('[data-id="'+code+'"]')
        l('.uit-first').wait_for()
    try:
        pick('CS114')
        overview='#cs-overview:visible'
        work='#page textarea'
        l(overview).wait_for()
        expect(l('#cs-overview a[download]')).to_have_attribute('href','assets/cs114/de-on-tap.docx')
        click('.uit-nav button[data-mode="0"]')
        first=count()
        l(work).first.fill('Câu đầu tiên')
        click('#page .ml-language button[lang=en]')
        expect(l('#page h2').first).to_have_text('Compute x̄, ȳ, w₁ and w₀.')
        expect(l(work).first).to_have_value('Câu đầu tiên')
        expect(l('#printing h2[lang=en]')).to_have_count(36)
        assert count()==first
        click('#page .ml-language button')
        if w<500:l('#mobile').select_option('3')
        else:click('#menu button:nth-of-type(4)')
        assert h()=='#0/3' and count()==first
        l(work).first.fill('Câu số 4')
        back(overview);assert h() in ('','#home')
        forward(work);assert h()=='#0/3'
        expect(l(work).first).to_have_value('Câu số 4')
        click('.uit-nav button[data-mode="1"]')
        assert h()=='#1/3'
        back(work);assert h()=='#0/3'
        expect(l(work).first).to_have_value('Câu số 4')
        back(overview)
        back('#query')
        print(w,'ML menu, draft, prev/next and course to hub OK')
        pick('CS114')
        l('#u-state').select_option('new')
        link=l('#cs-overview .u-entry .u-open').nth(8)
        link.evaluate("a=>a.scrollIntoView({block:'center',behavior:'instant'})")
        oldY=p.evaluate('scrollY')
        link.click()
        l(work).first.wait_for()
        back(overview)
        expect(l('#u-state')).to_have_value('new')
        p.wait_for_timeout(160)
        assert abs(p.evaluate('scrollY')-oldY)<6,(p.evaluate('scrollY'),oldY)
        l('#u-state').select_option('all')
        click('#cs-overview .u-entry .u-open')
        expect(l(work).first).to_have_value('Câu đầu tiên')
        back(overview)
        click('#cs-overview a[href="#2/0"]')
        l('#page #c9').wait_for()
        expect(l('#page .ml-reference')).to_have_count(10)
        expect(l('#page details[open]')).to_have_count(56)
        expect(l('#page .ml-result')).to_have_count(36)
        expect(l('#page .ml-diagram')).to_have_count(4)
        sim=l('#page .ml-try')
        expect(sim.locator('dd')).to_have_text(['0,67','1,00','0,33','0,50'])
        sim.locator('button').first.click()
        expect(sim.locator('dd')).to_have_text(['0,67']*4)
        sim.locator('input').press('End')
        expect(sim.locator('dd')).to_have_text(['0,50','Không xác định','0,00','0,00'])
        expect(l('#page #c1 h2').last).to_be_visible()
        expect(l('#page #c1 h2').nth(3)).to_contain_text('J(w) = (7/3)(w − 2)²')
        n=count()
        l('#c6').scroll_into_view_if_needed();p.wait_for_timeout(220)
        assert count()==n and h()!='#2/0',h()
        back(overview)
        p.goto(url)
        l('#query').fill('cs114 knn')
        click('#results a.result')
        l(work).first.wait_for();assert h()=='#0/8'
        n=count()
        p.reload()
        l(work).first.wait_for()
        assert count()==n
        back(overview);back('#query')
        print(w,'ML entry, read scroll, search and reload OK')
        pick('EC213')
        click('.navbtn:nth-child(2)')
        assert h()=='#chapters'
        click('.topicHead')
        assert h()=='#topic/1'
        back('.navbtn:nth-child(2).on');assert h()=='#chapters'
        back('#rows')
        click('.navbtn:nth-child(3)')
        n=count();p.keyboard.press('ArrowRight');p.keyboard.press('ArrowRight');p.wait_for_timeout(100);assert h()=='#card/2/0'
        assert count()==n
        back('#rows')
        click('#rows .btn')
        click('#dlg .primary')
        end=crm()['active']['exam0']['end']
        click('.opt')
        click('#side .square:nth-child(4)')
        back('#rows');forward('.opt')
        attempt=crm()['active']['exam0']
        assert [attempt['at'],attempt['end'],len(attempt['answers'])]==[3,end,1]
        click('#side .primary');click('#dlg .primary')
        assert h().startswith('#result/')
        back('#rows'); assert len(crm()['done'])==1 and 'exam0' not in crm()['active']
        print(w,'CRM chapters, cards, resume, submitted work OK')
        pick('IS336')
        click('.u-open')
        click('input[type=radio]')
        entry=h()
        assert entry.startswith('#practice/')
        back('.u-cover')
        forward('input[type=radio]');assert h()==entry
        back('.u-cover')
        click('.u-actions button:nth-child(2)')
        click('button[data-paper="0"]')
        click('input[type=radio]')
        timer=erp()['live']['end']
        back('button[data-erp="resume"]')
        assert erp()['live']['end']==timer
        forward('input[type=radio]:checked')
        assert erp()['live']['end']==timer
        click('button[data-erp="finish"]')
        assert h().startswith('#result/')
        back('button[data-paper="0"]')
        assert not erp().get('live')
        forward('#points')
        print(w,'ERP timed exam and practice OK')
        pick('EC229')
        click('.chapter')
        back('.chapter')
        pick('EC312')
        click('.pLink')
        click('[data-act="start:0"]')
        l('textarea').first.fill('Nháp')
        back('[data-act="go:run/0"],[data-act*="run/0"],[href="#run/0"]')
        forward('textarea');expect(l('textarea').first).to_have_value('Nháp')
        print(w,'EC229, EC312 OK',errors)
        pick('EC204')
        expect(l('.u-entry')).to_have_count(6)
        click('.u-entries a[href="#topic/0"]')
        expect(l('.mk-question')).to_have_count(3)
        click('.mk-question > button')
        expect(l('.incorrect')).to_have_count(1)
        back('.u-entries')
        click('a[href="#wrong"]')
        click('.mk-repeat')
        click('.mk-question > button:nth-of-type(3)')
        expect(l('.mk-question .correct')).to_have_attribute('aria-pressed','true')
        click('nav a[href="#brands"]')
        expect(l('.mk-directory a')).to_have_count(17)
        l('input[type=search]').fill('cham soc phu nu')
        expect(l('.mk-directory a')).to_have_count(1)
        click('.mk-directory a')
        expect(l('h1')).to_have_text('Laurier')
        l('#draft').fill('Đo mức nhớ thương hiệu')
        click('.mk-title button')
        click('.mk-solution summary')
        expect(l('.mk-solution h3')).to_have_count(3)
        click('.mk-pager button')
        back('.mk-directory')
        expect(l('.mk-directory a')).to_have_count(1)
        forward('#draft')
        p.reload()
        expect(l('#draft')).to_have_value('Đo mức nhớ thương hiệu')
        expect(l('.mk-pager button')).to_have_attribute('aria-pressed','true')
        click('nav a[href="#kpi"]')
        expect(l('output')).to_have_text(['2,5%','4%','75.000 đ','4 lần'])
        l('input[type=number]').first.fill('0')
        expect(l('output').first).to_have_text('—')
        p.goto(url+'#tien-do')
        expect(l('.record[data-id=EC204]')).to_contain_text('1 / 23')
        p.goto(url+'#da-luu')
        click('a.result[href*="ec204.html#brand/14"]')
        expect(l('#draft')).to_have_value('Đo mức nhớ thương hiệu')
        back('.u-cover')
        assert progress('ec312.r12.final.3')['exam']
        print(w,'EC204 navigation, drafts, review list and calculator OK')
        assert not errors,errors
    except:
        print('FAIL',p.url,'errors:',errors,'visible',l('body').inner_text()[:287])
        raise
    finally:ctx.close()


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
