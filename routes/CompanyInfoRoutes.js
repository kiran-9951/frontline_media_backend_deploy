const express = require("express");
const Router = express.Router();
const {CreateCompany,DeleteCompany,UpdateCompany,FetchAllCompany,FetchSingleCompany} = require("../controllers/CompanyInfoControllers");
const { upload } = require("../services/Cloudinory");
const { body } = require("express-validator");

const companyValidation = [
  body("name").notEmpty().withMessage("Company name is required"),
  body("industry").notEmpty().withMessage("Industry is required"),
  body("location").notEmpty().withMessage("Location is required"),
  body("size").isInt({ min: 1 }).withMessage("Size must be a positive number"),
  body("about").notEmpty().withMessage("About field is required"),
];

Router.post("/createcompany", upload.single("file"), companyValidation, CreateCompany);
Router.get("/allcompanies", FetchAllCompany);
Router.get("/company/:company_id", FetchSingleCompany);
Router.put("/updatecompany/:company_id", upload.single("file"), UpdateCompany);
Router.delete("/deletecompany/:company_id", DeleteCompany);

module.exports = Router;
