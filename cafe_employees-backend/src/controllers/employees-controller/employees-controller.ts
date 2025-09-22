import handleResponse from "../handle-response";
import * as employeesRepo from "../../repositories/employees-repository";
import { DBEmployeeGet, DBEmployee, Employee } from "../../models/employees.model";

/**
 * Controller for GET /employees?cafe=<cafeId>.
 * Returns complete list of employees if cafeId query param is not provided,
 * otherwise return the list of employees working for the cafe with the given cafeId.
 * 
 * @param { Request } req req
 * @param { Response } res res
 * @param { NextFunction } next next() function
 */
export const getEmployees = async (req: any, res: any, next: any) => {
  try {
    let data = [];
    if (req.query?.cafe) {
      data = await employeesRepo.getEmployeesByCafe(req.query.cafe);
    } else {
      data = await employeesRepo.getAllEmployees();
    }
    if (!data) {
      handleResponse(res, 500, "Unable to fetch employees from the database", null);
    } else {
      handleResponse(res, 200, "SUCCESS", data.map((employee: DBEmployeeGet): Employee => {
        return {
          employeeId: employee.id,
          name: employee.name,
          email: employee.email_address,
          phoneNumber: employee.phone_number,
          gender: employee.gender,
          cafe: employee.cafe_name,
          cafeId: employee.cafe_id
        }
      }));
    }
  } catch (err) {
    next(err); // errorHandling middleware to manage
  }
};

/**
 * Controller for POST /employee.
 * Adds a new employee instance into the database.
 * Expected request body:
 * {
 *   name: string;
 *   email: string;
 *   phoneNumber: string;
 *   gender: string;
 *   cafeId: string;
 * }
 * 
 * @param { Request } req req
 * @param { Response } res res
 * @param { NextFunction } next next() function
 */
export const addNewEmployee = async (req: any, res: any, next: any) => {
  try {
    const { name, email, phoneNumber, gender, cafeId } = req.body;
    const data = await employeesRepo.addNewEmployee(name, email, phoneNumber, gender, cafeId);
    if (!data) {
      handleResponse(res, 500, "Unable to add new employee to database", null);
    } else {
      const returnData = {
        employeeId: data.id,
        name: data.name,
        email: data.email_address,
        phoneNumber: data.phone_number,
        gender: data.gender,
        cafeId: data.cafe_id,
      };
      handleResponse(res, 200, "SUCCESS", returnData);
    }
  } catch (err) {
    next(err); // errorHandling middleware to manage
  }
};

/**
 * Controller for PUT /employee/:employeeId.
 * Updates saved employee details for the given employeeId path parameter.
 * Expected request body:
 * {
 *   name: string;
 *   email: string;
 *   phoneNumber: string;
 *   gender: string;
 *   cafeId: string;
 * }
 * 
 * @param { Request } req req
 * @param { Response } res res
 * @param { NextFunction} next next() function
 */
export const updateEmployeeDetails = async (req: any, res: any, next: any) => {
  try {
    const { name, email, phoneNumber, gender, cafeId } = req.body;
    const data = await employeesRepo.updateEmployeeDetails(req?.params?.employeeId, name, email, phoneNumber, gender, cafeId);
    if (!data) {
      handleResponse(res, 500, `Unable to update employee ${req?.params?.employeeId}`, null);
    } else {
      const returnData = {
        employeeId: data.id,
        name: data.name,
        email: data.email_address,
        phoneNumber: data.phone_number,
        gender: data.gender,
        cafeId: data.cafe_id,
      };
      handleResponse(res, 200, "SUCCESS", returnData);
    }
  } catch (err) {
    next(err); // errorHandling middleware to manage
  }
};

/**
 * Controller for DELETE /employee/:employeeId.
 * Deletes the cafe with the given employeeId (in path param).
 * 
 * @param { Request } req req
 * @param { Response } res res
 * @param { NextFunction} next next() function
 */
export const deleteEmployee = async (req: any, res: any, next: any) => {
  try {
    const data = await employeesRepo.deleteEmployee(req?.params?.employeeId);
    if (!data) {
      handleResponse(res, 500, `Unable to delete employee ${req?.params?.employeeId} from database`, null);
    } else {
      const returnData = {
        employeeId: data.id,
        name: data.name,
        email: data.email_address,
        phoneNumber: data.phone_number,
        gender: data.gender,
        cafeId: data.cafe_id,
      };
      handleResponse(res, 200, "SUCCESS", returnData);
    }
  } catch (err) {
    next(err); // errorHandling middleware to manage
  }
};