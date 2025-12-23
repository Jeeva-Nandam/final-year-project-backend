import { chromium } from "playwright";

export const scrapePrice = async (url) => {
  const browser = await chromium.launch({
    headless: true
  });

  const page = await browser.newPage({
    userAgent:
      "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120.0 Safari/537.36"
  });

  try {
    await page.goto(url, {
      waitUntil: "domcontentloaded",
      timeout: 60000
    });

    let priceText = null;

    // AMAZON
    if (url.includes("amazon")) {
      await page.waitForSelector(
        "#priceblock_ourprice, #priceblock_dealprice, .a-price-whole",
        { timeout: 15000 }
      );
      priceText = await page.$eval(
        "#priceblock_ourprice, #priceblock_dealprice, .a-price-whole",
        el => el.innerText
      );
    }

    // FLIPKART
    else if (url.includes("flipkart")) {
      await page.waitForSelector("._30jeq3", { timeout: 15000 });
      priceText = await page.$eval("._30jeq3", el => el.innerText);
    }

    // GENERIC (fallback)
    else {
      priceText = await page.evaluate(() => {
        const text = document.body.innerText;
        const match = text.match(/₹\s?[\d,]+/);
        return match ? match[0] : null;
      });
    }

    if (!priceText) {
      throw new Error("Price not found");
    }

    // Clean price ₹1,299 -> 1299
    const price = parseInt(
      priceText.replace(/[₹,]/g, "").trim(),
      10
    );

    return price;
  } catch (error) {
    console.error("Scraping failed:", error.message);
    throw error;
  } finally {
    await browser.close();
  }
};
