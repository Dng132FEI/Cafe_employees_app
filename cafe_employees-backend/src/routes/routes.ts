import express from "express";
import { 
    getCafes, 
    addNewCafe, 
    updateCafeDetails, 
    deleteCafe 
} from "../controllers/cafes-controller/cafes-controller";
import {
    getEmployees,
    addNewEmployee,
    updateEmployeeDetails,
    deleteEmployee
} from "../controllers/employees-controller/employees-controller";

const router = express.Router();

// Cafe API calls
router.get("/cafes", getCafes);
router.post("/cafe", addNewCafe);
router.put("/cafe/:cafeId", updateCafeDetails);
router.delete("/cafe/:cafeId", deleteCafe);

// Employee API calls
router.get("/employees", getEmployees);
router.post("/employee", addNewEmployee);
router.put("/employee/:employeeId", updateEmployeeDetails);
router.delete("/employee/:employeeId", deleteEmployee);

export default router;