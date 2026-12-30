from playwright.sync_api import expect

def run(p,narrow,snap,out):
    el=p.locator
    click=lambda q: el(q).click()
    def still(key):
        p.evaluate("window.scrollTo(0,0)")
        snap(key)
    expect(el('.big')).to_contain_text('pp')
    still('step1')
    first=el('.row b').inner_text()
    el('#noise').press('End')
    assert el('.row b').inner_text()!=first
    still('step2')
    click('#view')
    expect(el('.row')).to_have_count(7)
    still('step3')
    el('#studies').fill('4,-1')
    expect(el('#download')).to_be_disabled()
    click('#reset')
    with p.expect_download() as transfer:
        click('#download')
    assert transfer.value.suggested_filename=='trialglass.json'
