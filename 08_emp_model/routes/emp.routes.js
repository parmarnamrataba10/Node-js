

import express from "express";
import empController from "../controller/emp.controller.js";


const router = express.Router();

router.post("/ ",empController.register);

router.get("/empList", empController.allEmployee);
export default router;