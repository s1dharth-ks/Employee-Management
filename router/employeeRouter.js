import {Router} from "express";
import { addEmployee, getEmployee } from "../controller/employeeController.js";
import { authCheck } from "../middleware/authCheck.js";

const router = Router() 

router.get("/get",getEmployee)

router.use(authCheck)
router.post("/add",addEmployee)

export default router