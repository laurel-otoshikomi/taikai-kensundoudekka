// Run with Playwright available via NODE_PATH and the mobile preview on port 5181.
const assert = require('node:assert/strict');
const { chromium } = require('playwright');

async function verify(browser, width) {
    const page = await browser.newPage({ viewport: { width, height: 844 } });
    page.setDefaultTimeout(14000);
    let hidden = false;
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.route('**/rest/v1/tournaments*', route => {
        if (route.request().method() === 'PATCH') {
            const change = route.request().postDataJSON();
            assert.deepEqual(Object.keys(change), ['hide_ranking']);
            hidden = change.hide_ranking;
            return route.fulfill({ json: change });
        }
        if (hidden === null) return route.fulfill({ status: 403, json: {} });
        return route.fulfill({ json: { id: 'fixture', name: '架空大会・冬の湾岸検量杯', hide_ranking: hidden } });
    });
    await page.route('**/rest/v1/players*', route => route.fulfill({
        json: [{ zekken: 1, name: 'Fixture Player' }]
    }));
    await page.route('**/rest/v1/catches*', route => route.fulfill({
        json: [{ zekken: 1, length: 46.5, weight: 1580, created_at: new Date().toISOString() }]
    }));
    await page.goto('http://127.0.0.1:5181/?id=fixture');
    await verifyRegistration(page, 'admin');
    await page.locator('#settings-tab').click();
    const publication = page.locator('#ranking-publication');
    await publication.getByText('公開中').waitFor();
    await page.locator('#hide-ranking').check();
    await publication.getByText('非表示').waitFor();
    assert.equal(await page.locator('#delete-tournament-section').evaluate(el => el.open), false);
    await page.locator('#hide-ranking').uncheck();
    await publication.getByText('公開中').waitFor();
    await page.reload();
    await verifyRegistration(page, 'staff');
    await page.locator('#settings-tab').click();
    assert.equal(await page.locator('#tournament-management-card').isVisible(), false);
    await page.reload();
    const row = page.locator('#ranking-list').getByText(/Fixture Player/).first();
    await row.waitFor();
    const bounds = await page.locator('#ranking-list').boundingBox();
    console.log('Ranking start (px):', width, bounds.y);
    assert(bounds.y < 500);
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    assert.match(await page.locator('#summary-rule').textContent(), /1匹最大長寸/);
    assert.match(await page.locator('#ranking-list').textContent(), /1匹最大長寸/);
    if (width === 390) await page.locator('#realtime-toggle').uncheck({ force: true });
    await row.click();
    await page.locator('#player-detail-modal').waitFor();
    let release;
    const delayed = new Promise(resolve => { release = resolve; });
    const started = page.waitForRequest('**/rest/v1/catches*');
    await page.route('**/rest/v1/catches*', async route => {
        await delayed;
        await route.fallback();
    }, { times: 1 });
    const refresh = page.evaluate(() => window.manualRefreshRanking());
    await started;
    hidden = true;
    await page.getByText('順位は現在非表示です', { exact: true }).waitFor();
    release();
    await refresh;
    assert.equal(await page.locator('#player-detail-modal').count(), 0);
    for (const id of ['ranking-list', 'biggest-fish-list', 'smallest-fish-list', 'total-count-list']) {
        assert.equal(await page.locator('#' + id).textContent(), '');
    }
    hidden = false;
    await row.waitFor();
    hidden = null;
    await page.evaluate(() => window.manualRefreshRanking());
    await page.getByText('通信を確認しています').waitFor();
    assert.equal(await row.isVisible(), false);
    hidden = false;
    await row.waitFor();
    assert.deepEqual(errors, []);
    console.log('PASS visibility, recovery and registration:', width);
}

async function verifyRegistration(page, role) {
    await page.route('**/auth/v1/token*', route => route.fulfill({ json: {
        access_token: 'fixture', refresh_token: 'fixture', expires_in: 3600,
        token_type: 'bearer', user: { id: 'fixture' }
    } }));
    await page.route('**/rest/v1/tournament_members*', route =>
        route.fulfill({ json: route.request().headers().accept?.includes('object')
            ? { role } : [{ role }] }));
    await page.locator('#input-tab').click();
    await page.locator('#operator-email').fill('staff@example.test');
    await page.locator('#password-input').fill('fixture');
    await page.locator('#operator-login').click();
    await page.locator('#input-form').waitFor();
    await page.locator('#tab-zekken').click();
    const number = page.locator('#zekken-input');
    const length = page.locator('#length-input');
    const weight = page.locator('#weight-input');
    const button = page.locator('#register-catch');
    await number.fill('1');
    await length.fill('49.5');
    await weight.fill('1500');
    let writes = 0;
    let release;
    const delayed = new Promise(resolve => { release = resolve; });
    await page.route('**/rest/v1/catches*', async route => {
        if (route.request().method() !== 'POST') return route.fallback();
        writes++;
        if (writes === 1) {
            await delayed;
            return route.fulfill({ status: 403, json: {} });
        }
        return route.fulfill({ status: 201, body: '' });
    });
    await weight.press('Enter');
    assert(await button.isDisabled());
    await page.evaluate(() => { window.registerCatch(); });
    release();
    await page.locator('#register-catch:enabled').waitFor();
    assert.equal(writes, 1);
    assert.equal(await number.inputValue(), '1');
    assert.equal(await length.inputValue(), '49.5');
    assert.equal(await weight.inputValue(), '1500');
    await button.click();
    await page.waitForFunction(() => document.querySelector('#length-input').value === '');
    assert.equal(writes, 2);
    assert.equal(await weight.inputValue(), '');
}

(async () => {
    const browser = await chromium.launch({ channel: 'chrome' });
    try {
        await Promise.all([390, 1280].map(width => verify(browser, width)));
    } finally {
        await browser.close();
    }
})().catch(error => { console.error(error); process.exitCode = 1; });
