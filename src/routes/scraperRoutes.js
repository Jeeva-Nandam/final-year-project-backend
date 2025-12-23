import express from "express";
import { testScrape } from "../controller/scraperTestController.js";
import protect from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/test-scrape", protect, testScrape);

export default router;
