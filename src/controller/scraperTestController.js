import { scrapePrice } from "../services/scraperService.js";

export const testScrape = async (req, res) => {
  try {
    const { url } = req.body;

    if (!url) {
      return res.status(400).json({ message: "URL is required" });
    }

    const price = await scrapePrice(url);

    return res.json({
      success: true,
      price
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
