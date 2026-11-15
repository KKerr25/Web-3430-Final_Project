import { Role } from "../models/role.js";

// CREATE role
export const createRoleAPI = async (req, res, next) => {
  //333 Query needed here
  try {
    const role = new Role();
    role.name = req.body.name;

    await role.save();
    return res.status(200).json({ success: true, message: "Role created" });
  } catch (err) {
    console.log("Duplicate error:", err);
    console.log("Key pattern:", err.keyPattern);
    console.log("Key value:", err.keyValue);

    if (err.code === 11000) {
      const field = Object.keys(err.keyPattern || {})[0];

      return res.status(409).json({
        success: false,
        errorCode: err.code,
        field: field,
        message: `${field} is already in use!`,
      });
    }
    return res.status(500).json({ success: false, message: err.message });
  }
};

// GET /api/roles
export const allRolesAPI = async (req, res, next) => {
  try {
    const roles = await Role.find().exec();
    res.json(roles);
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Query failed" });
  }
};

// UPDATE role
export const updateRoleAPI = async (req, res, next) => {
  try {
    const role = await Role.findByIdAndUpdate(
      req.params.id,
      { name: req.body.name },
      { new: true, runValidators: true },
    );

    if (!role) {
      return res
        .status(404)
        .json({ success: false, message: "Role not found" });
    }

    res.json({ success: true, role });
  } catch (err) {
    next(err);
  }
};

// DELETE role
export const deleteRoleAPI = async (req, res, next) => {
  try {
    const role = await Role.findByIdAndDelete(req.params.id);

    if (!role) {
      return res
        .status(404)
        .json({ success: false, message: "Role not found" });
    }

    res.json({ success: true, role });
  } catch (err) {
    next(err);
  }
};

// Example info
export const dashInfo = (req, res, next) => {
  res.status(200).json({
    success: true,
    message: "Example info only available to logged in user",
  });
};
