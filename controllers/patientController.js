const Patient = require("../models/Patient");

// Create Patient
exports.createPatient = async (req, res) => {
  try {
    // Check if email already exists
    const existingPatient = await Patient.findOne({ email: req.body.email });
    if (existingPatient) {
      return res.status(400).json({ message: "Patient with this email already exists" });
    }

    const patient = await Patient.create(req.body);
    res.status(201).json(patient);
  } catch (error) {
    // Check for mongoose validation errors
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(val => val.message);
      return res.status(400).json({ message: "Validation Error", details: messages });
    }
    res.status(500).json({ message: error.message });
  }
};

// Get All Patients (with optional query filters)
exports.getPatients = async (req, res) => {
  try {
    const filter = {};
    const { email, patientType, status, doctorAssigned } = req.query;

    if (email) filter.email = email;
    if (patientType) filter.patientType = patientType;
    if (status) filter.status = status;
    if (doctorAssigned) filter.doctorAssigned = doctorAssigned;

    const patients = await Patient.find(filter).sort({ createdAt: -1 });

    res.status(200).json(patients);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Search Patient by Name or Disease
exports.searchPatient = async (req, res) => {
  try {
    const { query } = req.query;
    if (!query) {
      return res.status(400).json({ message: "Search query is required" });
    }

    const patients = await Patient.find({
      $or: [
        { fullName: { $regex: query, $options: "i" } },
        { disease: { $regex: query, $options: "i" } },
        { phoneNumber: { $regex: query, $options: "i" } }
      ]
    });

    res.status(200).json(patients);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get Patient by ID
exports.getPatientById = async (req, res) => {
  try {
    const patient = await Patient.findById(req.params.id);

    if (!patient) {
      return res.status(404).json({ message: "Patient not found" });
    }

    res.status(200).json(patient);
  } catch (error) {
    if (error.name === 'CastError') {
      return res.status(400).json({ message: "Invalid Patient ID format" });
    }
    res.status(500).json({ message: error.message });
  }
};

// Update Patient
exports.updatePatient = async (req, res) => {
  try {
    // Prevent updating to an email that already exists
    if (req.body.email) {
      const existingPatient = await Patient.findOne({ email: req.body.email, _id: { $ne: req.params.id } });
      if (existingPatient) {
        return res.status(400).json({ message: "Another patient with this email already exists" });
      }
    }

    const patient = await Patient.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!patient) {
      return res.status(404).json({ message: "Patient not found" });
    }

    res.status(200).json(patient);
  } catch (error) {
    if (error.name === 'CastError') {
      return res.status(400).json({ message: "Invalid Patient ID format" });
    }
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(val => val.message);
      return res.status(400).json({ message: "Validation Error", details: messages });
    }
    res.status(500).json({ message: error.message });
  }
};

// Delete Patient
exports.deletePatient = async (req, res) => {
  try {
    const patient = await Patient.findByIdAndDelete(req.params.id);

    if (!patient) {
      return res.status(404).json({ message: "Patient not found" });
    }

    res.status(200).json({ message: "Patient deleted successfully" });
  } catch (error) {
    if (error.name === 'CastError') {
      return res.status(400).json({ message: "Invalid Patient ID format" });
    }
    res.status(500).json({ message: error.message });
  }
};