import puppeteer from "puppeteer";

describe("Page start", () => {
  let browser;
  let page;

  beforeEach(async () => {
    browser = await puppeteer.launch({
      // headless: false,
      headless: true,
      slowMo: 100,
      devtools: false,
      args: ['--no-sandbox'],
    });

    page = await browser.newPage();
  });

  test("my test", async () => {
    await page.goto("http://localhost:9090");
    await page.waitForSelector("body");
    expect(true).toBeTruthy();
  });

  test("Click on the button", async () => {
    jest.setTimeout(10000);

    await page.goto("http://localhost:9090");

    await page.waitForSelector("#formContainer");
    const submit = await page.$("button");
    await submit.click();

    await page.waitForSelector(".popover", { state: "attached" });
    const isPopoverVisible = await page.evaluate(() => {
      const popover = document.querySelector(".popover");
      return !!(popover && popover.style.display !== "none");
    });
    expect(isPopoverVisible).toBe(true);
  });

  afterEach(async () => {
    if (browser) {
      await browser.close();
    }
  });
});
