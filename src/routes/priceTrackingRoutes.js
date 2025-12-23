import express from "express";
import { addProduct, getProducts } from "../controller/priceTrackingController";

const router = express.Router()

router.post('/add', authMiddleware, addProduct);
router.get('/list', authMiddleware, getProducts);
