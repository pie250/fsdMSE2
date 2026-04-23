const Grievance = require("../models/Grievance");

// CREATE
exports.createGrievance = async (req, res) => {
  const grievance = new Grievance({
    ...req.body,
    user: req.user
  });
  await grievance.save();
  res.json(grievance);
};

// GET ALL
exports.getGrievances = async (req, res) => {
  const grievances = await Grievance.find({ user: req.user });
  res.json(grievances);
};

// GET BY ID
exports.getGrievanceById = async (req, res) => {
  const grievance = await Grievance.findById(req.params.id);
  res.json(grievance);
};

// UPDATE
exports.updateGrievance = async (req, res) => {
  const grievance = await Grievance.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(grievance);
};

// DELETE
exports.deleteGrievance = async (req, res) => {
  await Grievance.findByIdAndDelete(req.params.id);
  res.json({ msg: "Deleted" });
};

// SEARCH
exports.searchGrievance = async (req, res) => {
  const { title } = req.query;

  const grievances = await Grievance.find({
    title: { $regex: title, $options: "i" },
    user: req.user
  });

  res.json(grievances);
};