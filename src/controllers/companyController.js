const {
  createCompany,
  getAllCompanies,
  getCompanyById,
  updateCompany,
  deleteCompany,
} = require("../models/Company");

exports.create = async (req, res) => {
  const { name, description, location } = req.body;
  const userId = req.user.id;
  const company = await createCompany(name, description, location, userId);
  res.status(201).json({ status: "success", data: company });
};

exports.list = async (req, res) => {
  const companies = await getAllCompanies();
  res.status(200).json({ status: "success", data: companies });
};

exports.detail = async (req, res) => {
  const { id } = req.params;
  const company = await getCompanyById(id);
  if (!company)
    return res
      .status(404)
      .json({ status: "failed", message: "Company not found" });
  res.status(200).json({ status: "success", data: company });
};

exports.update = async (req, res) => {
  const { id } = req.params;
  const { name, description, location } = req.body;
  const company = await updateCompany(id, name, description, location);
  if (!company)
    return res
      .status(404)
      .json({ status: "failed", message: "Company not found" });
  res.status(200).json({ status: "success", data: company });
};

exports.remove = async (req, res) => {
  const { id } = req.params;
  await deleteCompany(id);
  res.status(200).json({ status: "success", message: "Company deleted" });
};
