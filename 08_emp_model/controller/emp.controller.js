

import mongoose from "mongoose";
import employeeModel from "../model/emp.model.js";
import HttpError from "../middleware/HttpError.js";

const register = async (req, res, next) => {
  try {
    const {
      empName,
      email,
      salary,
      designation,
      phoneNumber,
    } = req.body;

    const newEmployee = new employeeModel({
      empName,
      empID: String(Date.now()),
      email,
      salary,
      designation,
      phoneNumber,
    });

    await newEmployee.save();

    res.status(201).json({
      success: true,
      message: "Employee added successfully",
      newEmployee,
    });

  } catch (error) {
    next(new HttpError(500, error.message));
  }
};



const allEmployee = async (req, res, next) => {
  try {
    const empList = await employeeModel.find({});

    res.status(200).json({
      success: true,
      message: "Employee data found successfully",
      empList,
    });

  } catch (error) {
    next(new HttpError(500, error.message));
  }
};



const getEmployeeById = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return next(new HttpError(400, "Invalid employee ID"));
    }

    const employee = await employeeModel.findById(id);

    if (!employee) {
      return next(new HttpError(404, "Employee not found"));
    }

    res.status(200).json({
      success: true,
      message: "Employee found successfully",
      employee,
    });

  } catch (error) {
    next(new HttpError(500, error.message));
  }
};



const updateEmployee = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return next(new HttpError(400, "Invalid employee ID"));
    }

    const updatedEmployee = await employeeModel.findByIdAndUpdate(
      id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!updatedEmployee) {
      return next(new HttpError(404, "Employee not found"));
    }

    res.status(200).json({
      success: true,
      message: "Employee updated successfully",
      updatedEmployee,
    });

  } catch (error) {
    next(new HttpError(500, error.message));
  }
};



const deleteEmployee = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return next(new HttpError(400, "Invalid employee ID"));
    }

    const deletedEmployee = await employeeModel.findByIdAndDelete(id);

    if (!deletedEmployee) {
      return next(new HttpError(404, "Employee not found"));
    }

    res.status(200).json({
      success: true,
      message: "Employee deleted successfully",
      deletedEmployee,
    });

  } catch (error) {
    next(new HttpError(500, error.message));
  }
};


export default {
  register,
  allEmployee,
  getEmployeeById,
  updateEmployee,
  deleteEmployee,
};
