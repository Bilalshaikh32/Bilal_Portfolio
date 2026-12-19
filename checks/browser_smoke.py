"""Run portfolio interaction checks against a local static server.

Usage: python checks/browser_smoke.py
Optional: PORTFOLIO_CHROMIUM=/path/to/chromium for system Chromium.
"""
import os
import threading
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

from playwright.sync_api import expect, sync_playwright

ROOT = Path(__file__).resolve().parents[1]


class QuietHandler(SimpleHTTPRequestHandler):
    def log_message(self, *_args):
        pass

    def copyfile(self, source, outputfile):
        try:
            super().copyfile(source, outputfile)
        except (BrokenPipeError, ConnectionResetError):
            pass


def run(browser, origin):
    failures = []
    for width in (1280, 390):
        context = browser.new_context(viewport={"width": width, "height": 900}, reduced_motion="reduce")
        context.route("**/*", lambda route: route.continue_() if route.request.url.startswith(origin + "/") else route.abort())
        page = context.new_page()
        errors = []
        page.on("pageerror", lambda error: errors.append(str(error)))
        page.goto(origin + "/")

        def filters():
            control = page.get_by_role("button", name="Automation", exact=True)
            control.focus()
            page.keyboard.press("Enter")
            expect(control).to_have_attribute("aria-pressed", "true")
            expect(page.locator("#project-grid > article")).to_have_count(1)
            expect(page.locator("#projects-count")).to_have_text("01 PROJECT")
            expect(control).to_be_focused(timeout=700)
            all_projects = page.get_by_role("button", name="All", exact=True)
            all_projects.focus()
            page.keyboard.press("Space")
            expect(all_projects).to_be_focused(timeout=700)
            expect(page.locator("#project-grid > article")).to_have_count(6)

        def dialog():
            trigger = page.get_by_role("button", name="View LeadFlow AI details")
            trigger.focus()
            page.keyboard.press("Enter")
            expect(page.get_by_role("dialog")).to_be_visible()
            page.keyboard.press("Escape")
            expect(page.get_by_role("dialog")).to_be_hidden()
            expect(trigger).to_be_focused()

        def project_evidence():
            first_card = page.locator("#project-grid > article").first
            expect(first_card.get_by_role("heading")).to_have_text("NEXORA TECH")
            expect(first_card.get_by_role("img")).to_have_attribute("alt", __import__("re").compile(r"NEXORA TECH"))
            first_card.get_by_role("button", name="View NEXORA TECH details").click()
            modal = page.get_by_role("dialog")
            expect(modal.get_by_role("heading", name="What I personally built")).to_be_visible()
            expect(modal.get_by_role("link", name="View storefront source")).to_have_attribute("href", "https://github.com/Bilalshaikh32/NEXORA-TECH")
            shots = modal.locator(".case-screens img")
            assert shots.count() >= 1, "Missing storefront capture"
            for shot in shots.all():
                shot.scroll_into_view_if_needed()
                expect(shot).to_be_visible()
                assert shot.evaluate("img => img.complete && img.naturalWidth > 0"), "Screenshot failed to load"
            page.keyboard.press("Escape")
            qa_filter = page.get_by_role("button", name="QA", exact=True)
            qa_filter.click()
            expect(page.locator("#project-grid > article")).to_have_count(1)
            expect(page.get_by_role("heading", name="DispatchGuard QA")).to_be_visible()
            assert page.evaluate("document.documentElement.scrollWidth === innerWidth"), "Unexpected horizontal overflow"

        def earthscape_evidence():
            demo_url = "https://earthscape-demo.onrender.com/guest/"
            featured_card = page.locator("#project-grid > article").nth(1)
            expect(featured_card.get_by_role("heading")).to_have_text("EarthScape")
            expect(featured_card.get_by_text("FEATURED", exact=True)).to_be_visible()
            expect(featured_card.get_by_role("link", name="Try Live Demo")).to_have_attribute("href", demo_url)
            data_filter = page.get_by_role("button", name="Data", exact=True)
            data_filter.click()
            expect(data_filter).to_have_attribute("aria-pressed", "true")
            card = page.locator("#project-grid > article")
            expect(card).to_have_count(1)
            shot = card.get_by_role("img")
            shot.scroll_into_view_if_needed()
            expect(shot).to_be_visible()
            expect(shot).not_to_have_js_property("naturalWidth", 0)
            trigger = card.get_by_role("button", name="View EarthScape details")
            trigger.focus()
            page.keyboard.press("Enter")
            modal = page.get_by_role("dialog")
            expect(modal.get_by_role("link", name="Try Live Demo")).to_have_attribute("href", demo_url)
            expect(modal.get_by_role("link", name="See the Gilgit data case")).to_have_attribute(
                "href", "https://earthscape-demo.onrender.com/guest/compare/pakistan?city_a=Karachi&city_b=Gilgit"
            )
            expect(modal.get_by_text("Private repository — no public source link")).to_be_visible()
            expect(modal.get_by_text("I led our Aptech team", exact=False)).to_be_visible()
            modal_shot = modal.locator(".case-screens img").first
            modal_shot.scroll_into_view_if_needed()
            expect(modal_shot).not_to_have_js_property("naturalWidth", 0)
            assert page.evaluate("document.documentElement.scrollWidth === innerWidth"), "Unexpected horizontal overflow"
            page.keyboard.press("Escape")
            expect(trigger).to_be_focused()

        def earthscape_walkthrough():
            media_requests = []
            page.on("request", lambda request: media_requests.append(request.url) if request.url.endswith(".mp4") else None)
            card = page.locator('[data-project-key="earthscape"]')
            expect(page.get_by_role("button", name="Watch 30s demo")).to_have_count(1)
            card.get_by_role("button", name="View EarthScape details").click()
            modal = page.get_by_role("dialog")
            video = modal.locator("video")
            expect(video).to_be_hidden()
            assert video.get_attribute("src") is None
            assert not media_requests
            page.keyboard.press("Escape")
            watch = card.get_by_role("button", name="Watch 30s demo")
            watch.focus()
            page.keyboard.press("Enter")
            expect(modal.locator("summary")).to_be_focused()
            expect(video).to_be_visible()
            assert video.evaluate("(v)=>v.paused && !v.autoplay")
            video.evaluate("(v)=>v.play()")
            expect(video).to_have_js_property("videoWidth", 1250, timeout=6000)
            assert video.evaluate("(v)=>v.duration") == 30
            assert media_requests
            assert page.evaluate("document.documentElement.scrollWidth === innerWidth")
            page.keyboard.press("Escape")
            expect(watch).to_be_focused()
            assert page.locator("#project-modal video").evaluate("(v)=>v.paused")

        def gallery():
            cards = page.locator("#project-grid > article")
            expect(cards).to_have_count(6)
            for card in cards.all():
                trigger = card.get_by_role("button", name="View ", exact=False)
                title = card.get_by_role("heading").text_content()
                cover = card.locator(".project-card-media")
                cover.scroll_into_view_if_needed()
                bounds = cover.bounding_box()
                page.mouse.click(bounds["x"] + bounds["width"] / 2, bounds["y"] + bounds["height"] / 2)
                modal = page.get_by_role("dialog")
                expect(modal.get_by_role("heading", level=2)).to_have_text(title)
                cover_image = cover.locator("img")
                expect(cover_image).to_have_count(1)
                expect(cover_image).not_to_have_js_property("naturalWidth", 0)
                full = modal.locator(".case-screen-link").first
                expect(full).to_have_attribute("href", cover_image.get_attribute("src"))
                expect(full).to_have_attribute("target", "_blank")
                notes = modal.locator(".case-design")
                expect(notes.get_by_role("heading", name="Design & interaction")).to_be_visible()
                credits = notes.get_by_role("link").all()
                assert credits, "Missing photography credit"
                for credit in credits:
                    assert (credit.get_attribute("href") or "").startswith("https://"), "Invalid source URL"
                for screenshot in modal.locator(".case-screens img").all():
                    screenshot.scroll_into_view_if_needed()
                    expect(screenshot).not_to_have_js_property("naturalWidth", 0)
                page.keyboard.press("Escape")
                trigger.focus()
                page.keyboard.press("Enter")
                expect(modal).to_be_visible()
                page.keyboard.press("Escape")
                expect(trigger).to_be_focused()
            assert page.evaluate("document.documentElement.scrollWidth === innerWidth"), "Gallery overflows viewport"

        def contact():
            submit = page.get_by_role("button", name="Create email draft")
            submit.click()
            expect(page.locator("#contact-name")).to_be_focused()
            expect(page.locator("#error-email")).not_to_be_empty()
            for key, value in {
                "name": "QA Tester", "email": "qa@example.com",
                "subject": "QA test draft", "message": "This is a synthetic portfolio smoke check.",
            }.items():
                page.locator(f"#contact-{key}").fill(value)
            submit.click()
            expect(page.get_by_role("status").filter(has_text="Nothing has been sent")).to_be_visible()
            assert (page.get_by_role("link", name="Open email app").get_attribute("href") or "").startswith("mailto:")

        def mobile_nav():
            menu = page.locator("#mobile-menu-toggle")
            menu.focus()
            page.keyboard.press("Enter")
            expect(menu).to_have_attribute("aria-expanded", "true")
            page.keyboard.press("Escape")
            expect(menu).to_have_attribute("aria-expanded", "false")
            expect(menu).to_be_focused()

        scenarios = [filters, dialog, project_evidence, earthscape_evidence, earthscape_walkthrough, gallery, contact] + ([mobile_nav] if width == 390 else [])
        for scenario in scenarios:
            try:
                page.reload()
                scenario()
                print(f"PASS {width}px {scenario.__name__}")
            except AssertionError as error:
                print(f"FAIL {width}px {scenario.__name__}: {str(error).splitlines()[0]}")
                failures.append(f"{width}px {scenario.__name__}")
        if errors:
            failures.append(f"{width}px uncaught page errors: {errors}")
        context.close()
    if failures:
        raise SystemExit("Failed: " + "; ".join(failures))


if __name__ == "__main__":
    with ThreadingHTTPServer(("127.0.0.1", 0), partial(QuietHandler, directory=ROOT)) as server:
        threading.Thread(target=server.serve_forever, daemon=True).start()
        try:
            with sync_playwright() as playwright:
                path = os.environ.get("PORTFOLIO_CHROMIUM")
                browser = playwright.chromium.launch(**({"executable_path": path} if path else {}))
                print(f"Chromium {browser.version} | local HTTP | external requests blocked")
                run(browser, f"http://127.0.0.1:{server.server_port}")
                browser.close()
        finally:
            server.shutdown()
