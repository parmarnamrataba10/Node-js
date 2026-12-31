

import mongoose from "mongoose";

const employeeSchema = mongoose.Schema({
  empName: {
    type: String,
    required: true,
    trim: true,
  },

  empID: {
    type: String,
    required: true,
    unique: true,
  },

  email: {
    type: String,
    required: true,
    unique: true,
  },

  salary: {
    type: Number,
    required: true,
  },

  designation: {
    type: String,
    required: true,
    enum: ["HR", "Manager", "Developer", "Designer", "Employee"],
    default: "Employee",
  },

  phoneNumber: {
    type: String,
    required: true,
    unique: true,
  },

  isActive: {
    type: Boolean,
    default: true,
  },
});

const employeeModel = mongoose.model("employees", employeeSchema);

export default employeeModel;
