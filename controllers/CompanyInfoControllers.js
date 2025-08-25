const CompanyModel = require("../models/CompanyInfoModel");
const {validationResult } = require("express-validator");
const { deleteAssetFromCloud } = require("../services/Cloudinory");

const CreateCompany = async (req, res) => {
    try {
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
            return res.status(400).json({ errors: errors.array().map(e => e.msg) });
        }
        const { name, industry, location, size, founded_year, about } = req.body;
        const file = req.file ? req.file.path : null;

        const checkIfCompanyExist = await CompanyModel.findOne({ name }).lean();
        if (checkIfCompanyExist) {
            return res.status(400).json({ result: "ALREADY_EXISTING_COMPANY" });
        }
        const NewCompany = new CompanyModel({
            name,
            industry,
            location,
            size,
            founded_year,
            about,
            file
        });
        await NewCompany.save();
        return res.status(201).json({ result: "SUCCESS", company: NewCompany });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ result: "SERVER_ERROR", error: error.message })
    }
};

const FetchAllCompany = async (req, res) => {
    try {
        const filters = {};
        if (req.query.name) filters.name = new RegExp(req.query.name, "i");
        if (req.query.industry) filters.industry = req.query.industry;
        if (req.query.location) filters.location = req.query.location;

        const companies = await CompanyModel.find(filters).lean();
        return res.status(200).json({ result: "SUCCESS", companies });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ result: "SERVER_ERROR", error: error.message })
    }
};


const FetchSingleCompany = async (req, res) => {
    try {
        const { company_id } = req.params;
        const company = await CompanyModel.findById(company_id).lean();
        if (!company) {
            return res.status(404).json({ result: "COMPANY_NOT_FOUND" });
        }
        return res.status(200).json({ result: "SUCCESS", company });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ result: "SERVER_ERROR", error: error.message })
    }
};

const UpdateCompany = async (req, res) => {
    try {
        const { company_id } = req.params;
        const { name, industry, location, size, founded_year, about } = req.body;
        const company = await CompanyModel.findById(company_id)
        if (!company) {
            return res.status(404).json({ result: "COMPANY_NOT_FOUND" });
        }
        company.name = name || company.name
        company.industry = industry || company.industry
        company.about = about || company.about
        company.size = size || company.size
        company.founded_year = founded_year || company.founded_year
        company.file = req.file.path || company.file
        company.location = location || company.location

        return res.status(200).json({ result: "SUCCESS", company });
    }
    catch (error) {
        console.log(error);
        return res.status(500).json({ result: "SERVER_ERROR", error: error.message })
    }
};

const DeleteCompany = async (req, res) => {
    try {
        const { company_id } = req.params;
        const company = await CompanyModel.findById(company_id);
        if (!company) {
            return res.status(404).json({ result: "COMPANY_NOT_FOUND" });
        }
        if (company.file) {
            await deleteAssetFromCloud(company.file);
        }
        await CompanyModel.findByIdAndDelete(company_id);
        return res.status(200).json({ result: "SUCCESS" });
    } 
    catch (error) {
        console.log(error);
        return res.status(500).json({ result: "SERVER_ERROR", error: error.message })
    }
};

module.exports = {
    CreateCompany,
    DeleteCompany,
    UpdateCompany,
    FetchAllCompany,
    FetchSingleCompany,
};
