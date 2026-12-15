"""End-to-end regression for the local, synthetic Relay Inbox."""
import os
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread

from playwright.sync_api import expect, sync_playwright

ROOT = Path(__file__).resolve().parents[1]


class QuietHandler(SimpleHTTPRequestHandler):
    def log_message(self, *_args):
        pass


def exercise(page, url):
    page.set_default_timeout(5000)
    blocked = []
    errors = []
    prefix = url + "/"

    def route_request(route):
        if route.request.url.startswith(prefix):
            route.continue_()
        else:
            blocked.append(route.request.url)
            route.abort()

    page.route("**/*", route_request)
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.goto(prefix, wait_until="domcontentloaded")
    tickets = page.get_by_role("list", name="Tickets")
    results = page.get_by_role("status")
    search = page.get_by_role("searchbox", name="Search tickets")
    status = page.get_by_label("Status", exact=True)
    priority = page.get_by_label("Priority", exact=True)
    expect(tickets.get_by_role("listitem")).to_have_count(4)
    expect(results).to_have_text("4 of 4 tickets")
    assert page.evaluate("document.documentElement.scrollWidth === innerWidth")

    search.fill("  INVOICE  ")
    expect(results).to_have_text("2 of 4 tickets")
    status.select_option("open")
    priority.select_option("urgent")
    expect(results).to_have_text("1 of 4 tickets")
    row = tickets.get_by_role("button", name="RL-104", exact=False)
    expect(row).to_be_visible()

    row.focus()
    page.keyboard.press("Enter")
    dialog = page.get_by_role("dialog", name="Invoice export shows an empty file")
    expect(dialog).to_be_visible()
    expect(dialog.get_by_role("button", name="Close")).to_be_focused()
    page.keyboard.press("Tab")
    expect(dialog.get_by_role("button", name="Mark resolved")).to_be_focused()
    page.keyboard.press("Escape")
    expect(dialog).not_to_be_visible()
    expect(row).to_be_focused()

    # Error and retry keep the selected filters.
    simulate = page.get_by_role("button", name="Simulate load error")
    simulate.click()
    expect(page.get_by_role("alert")).to_have_text("Simulated error only. No ticket data was changed.")
    retry = page.get_by_role("button", name="Retry loading")
    expect(retry).to_be_focused()
    retry.press("Enter")
    expect(page.get_by_role("alert")).to_have_count(0)
    expect(results).to_have_text("1 of 4 tickets")
    expect(simulate).to_be_focused()

    row.click()
    dialog.get_by_role("button", name="Mark resolved").click()
    expect(dialog).not_to_be_visible()
    expect(search).to_be_focused()
    expect(results).to_have_text("0 of 4 tickets")
    expect(page.get_by_role("heading", name="No matching tickets")).to_be_visible()
    expect(page.locator("#done-count")).to_have_text("2")
    page.get_by_role("button", name="Reset search").click()
    expect(search).to_be_focused()
    expect(results).to_have_text("4 of 4 tickets")

    row.click()
    dialog.get_by_role("button", name="Reopen ticket").click()
    expect(row).to_be_focused()
    expect(page.locator("#done-count")).to_have_text("1")

    page.reload()
    expect(results).to_have_text("4 of 4 tickets")
    expect(page.locator("#open-count")).to_have_text("3")
    assert page.evaluate("document.documentElement.scrollWidth === innerWidth")
    assert not blocked, f"Unexpected outbound requests: {blocked}"
    assert not errors, f"Browser page errors: {errors}"


def main():
    with ThreadingHTTPServer(("127.0.0.1", 0), partial(QuietHandler, directory=ROOT)) as server:
        worker = Thread(target=server.serve_forever, daemon=True)
        worker.start()
        try:
            url = f"http://127.0.0.1:{server.server_port}"
            with sync_playwright() as playwright:
                browser = playwright.chromium.launch(executable_path=os.getenv("LAB_CHROMIUM_PATH"))
                for width, height in [(1440, 900), (390, 844)]:
                    page = browser.new_page(viewport={"width": width, "height": height})
                    try:
                        exercise(page, url)
                        print(f"PASS {width}×{height}: filters, keyboard dialog, retry, resolve, reset, reopen, reload")
                    finally:
                        page.close()
                print(f"Chromium {browser.version}")
                browser.close()
        finally:
            server.shutdown()
            worker.join()


if __name__ == "__main__":
    main()
