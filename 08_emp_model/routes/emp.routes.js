

import express from "express";

import empController from "../controller/emp.controller.js";

import validate from "../middleware/validate.js";

import {employeeSchema, updateEmployeeSchema,} from "../validation/emp.validation.js";

const router = express.Router();

router.post("/",validate(employeeSchema),empController.register);

router.get("/empList", empController.allEmployee);

router.get("/:id", empController.getEmployeeById);

router.put("/:id",empController.updateEmployee);

router.patch("/:id",validate(updateEmployeeSchema),empController.updateEmployee);

router.delete("/:id", empController.deleteEmployee);

export default router;
