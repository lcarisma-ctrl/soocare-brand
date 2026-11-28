import json, os, sys
from playwright.sync_api import sync_playwright

URL = "https://lcarisma-ctrl.github.io/soocare-brand/"
OUT = "/workspace/work/soocare-brand/screens"
os.makedirs(OUT, exist_ok=True)

MEASURE = r"""
() => {
  const vw = window.innerWidth;
  const doc = document.documentElement;
  const imgs = Array.from(document.images).map(i => ({
    src: i.currentSrc || i.src, complete: i.complete, w: i.naturalWidth, h: i.naturalHeight
  }));
  const broken = imgs.filter(i => i.w === 0);
  const wide = [];
  document.querySelectorAll('body *').forEach(el => {
    const r = el.getBoundingClientRect();
    if (r.width > 0 && r.right > vw + 1) {
      const cs = getComputedStyle(el);
      if (cs.position === 'fixed' && cs.visibility === 'hidden') return;
      wide.push({ tag: el.tagName, cls: (el.className || '').toString().slice(0, 60), right: Math.round(r.right) });
    }
  });
  const links = Array.from(document.querySelectorAll('a')).map(a => ({
    text: (a.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 40),
    href: a.getAttribute('href')
  }));
  return {
    viewport: vw,
    scrollWidth: doc.scrollWidth,
    bodyScrollWidth: document.body.scrollWidth,
    overflowX: doc.scrollWidth > vw,
    imgTotal: imgs.length,
    broken,
    wideCount: wide.length,
    wide: wide.slice(0, 8),
    links,
    title: document.title,
    h1: (document.querySelector('h1') || {}).innerText || '',
    contactHeading: (document.querySelector('#contact h2') || {}).innerText || '',
    ctaCount: document.querySelectorAll('#contact a.s-btn').length,
    formCount: document.querySelectorAll('#contact form, #contact input, #contact textarea').length,
    sections: Array.from(document.querySelectorAll('section')).map(s => s.id || s.className)
  };
}
"""

results = {}
console_msgs = []
failed = []

with sync_playwright() as p:
    browser = p.chromium.launch()
    for w, h, tag in [(1280, 900, "1280"), (390, 844, "390")]:
        ctx = browser.new_context(viewport={"width": w, "height": h}, device_scale_factor=1,
                                  user_agent=None if w > 500 else
                                  "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1")
        page = ctx.new_page()
        errs, bad = [], []
        page.on("console", lambda m, tag=tag: (errs.append(f"{m.type}: {m.text}") if m.type in ("error", "warning") else None))
        page.on("pageerror", lambda e, tag=tag: errs.append(f"pageerror: {e}"))
        page.on("response", lambda r, tag=tag: bad.append(f"{r.status} {r.url}") if r.status >= 400 else None)

        resp = None
        for attempt in range(3):
            try:
                resp = page.goto(URL, wait_until="networkidle", timeout=60000)
                break
            except Exception as e:
                print("retry goto", attempt, e)
        status = resp.status if resp else None
        page.wait_for_timeout(1200)
        # 지연 로딩 이미지까지 모두 불러오도록 끝까지 스크롤
        page.evaluate("""async () => {
          const step = Math.round(window.innerHeight * 0.8);
          for (let y = 0; y < document.body.scrollHeight; y += step) {
            window.scrollTo(0, y);
            await new Promise(r => setTimeout(r, 120));
          }
          window.scrollTo(0, document.body.scrollHeight);
          await new Promise(r => setTimeout(r, 600));
          window.scrollTo(0, 0);
          await new Promise(r => setTimeout(r, 400));
        }""")
        page.wait_for_timeout(800)

        data = page.evaluate(MEASURE)
        results[tag] = {"http": status, **data,
                        "console": errs, "badResponses": bad}

        page.screenshot(path=f"{OUT}/live-{tag}-hero.png")
        page.screenshot(path=f"{OUT}/live-{tag}-full.png", full_page=True)

        # 상담 섹션
        el = page.query_selector("#contact")
        if el:
            el.scroll_into_view_if_needed()
            page.wait_for_timeout(700)
            el.screenshot(path=f"{OUT}/live-{tag}-contact.png")
            page.screenshot(path=f"{OUT}/live-{tag}-contact-view.png")

        # 네비게이션 앵커 동작
        nav_ok = None
        if w > 500:
            page.evaluate("window.scrollTo(0,0)")
            page.click("header nav a[href='#programs']")
            page.wait_for_timeout(1200)
            nav_ok = page.evaluate("() => ({hash: location.hash, top: Math.round(document.getElementById('programs').getBoundingClientRect().top)})")
        else:
            page.evaluate("window.scrollTo(0,0)")
            page.click("button.s-burger")
            page.wait_for_timeout(700)
            page.screenshot(path=f"{OUT}/live-390-menu.png")
            drawer_links = page.eval_on_selector_all(".s-drawer__link", "els => els.map(e => e.textContent.trim())")
            nav_ok = {"drawer": drawer_links}
            page.click(".s-drawer__close")
            page.wait_for_timeout(400)
        results[tag]["nav"] = nav_ok

        # 하단 모바일 바 링크 (390)
        if w <= 500:
            results[tag]["mobilebar"] = page.eval_on_selector_all(".s-mobilebar a", "els => els.map(e => [e.textContent.trim(), e.getAttribute('href')])")

        ctx.close()

    browser.close()

# 자산 상태 확인
open("/workspace/work/soocare-brand/screens/live-verify.json", "w").write(json.dumps(results, ensure_ascii=False, indent=2))
for k, v in results.items():
    print(k, "http", v["http"], "| overflowX", v["overflowX"], "scrollW", v["scrollWidth"], "vw", v["viewport"],
          "| imgs", v["imgTotal"], "broken", len(v["broken"]), "| wide", v["wideCount"],
          "| cta", v["ctaCount"], "form fields", v["formCount"], "| console", len(v["console"]), "| bad", len(v["badResponses"]))
    if v["broken"]: print("  broken:", v["broken"])
    if v["console"]: print("  console:", v["console"])
    if v["badResponses"]: print("  bad:", v["badResponses"])
    print("  wide sample:", v["wide"])

