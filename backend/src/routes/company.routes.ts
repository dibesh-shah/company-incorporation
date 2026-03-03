import express from "express";
import { addShareholders, createCompany, getAllCompanies, getCompanyById } from "../controllers/company.controller";

const router = express.Router();

router.post("/companies", createCompany);
router.post("/companies/:id/shareholders", addShareholders);
router.get("/companies/:id", getCompanyById);
router.get("/companies", getAllCompanies);

export default router;