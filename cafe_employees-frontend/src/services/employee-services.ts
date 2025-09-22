import cafeEmployeesAxiosWrapper from "./axios-wrapper";
import { EmployeeRequest, Employee, GetEmployeesResponse, EmployeesOperationResponse } from "../models/employees.model";

/**
 * Call GET /employees?cafe=<cafe> to return the list of all employees if cafe is not provided,
 * or return the list of employees from the provided cafeId.
 * 
 * @param { string } cafeId Optional parameter - to filter return list by cafe field.
 * @returns List of employees from the given cafeId (if provided), or list of all cafes (if cafeId is not provided).
 */
async function getEmployeesList(cafeId?: string): Promise<GetEmployeesResponse> { 
  const { cafeEmployeesGet } = cafeEmployeesAxiosWrapper();
  if (cafeId) {
    const targetUrl = `/employees?cafe=${cafeId}`;
    const response = await cafeEmployeesGet(targetUrl);
    return response?.data;
  } else {
    const targetUrl = `/employees`;
    const response = await cafeEmployeesGet(targetUrl);
    return response?.data;
  }
};

/**
 * Call POST /employees to add a new employee instance. The id is auto-populated by backend.
 * 
 * @param { EmployeeRequest } employeeRequest Details of the new employee to be added.
 * @returns Object containing the new employee instance added (includes id in uuid format).
 */
async function addNewEmployee(employeeRequest: EmployeeRequest): Promise<EmployeesOperationResponse> { 
  const { cafeEmployeesPost } = cafeEmployeesAxiosWrapper();
  const targetUrl = `/employee`;
  const response = await cafeEmployeesPost(targetUrl, employeeRequest);
  return response?.data;
};

/**
 * Call PUT /employees/:employeeId to update information about a employee. The employeeId is auto-populated by backend.
 * 
 * @param { string } employeeId employeeId of the instance to update.
 * @param { EmployeeRequest } employeeRequest Updated employee details.
 * @returns Object containing updated details for the employee
 */
async function updateEmployeeDetails(employeeId: string, employeeRequest: EmployeeRequest): Promise<EmployeesOperationResponse> { 
  const { cafeEmployeesPut } = cafeEmployeesAxiosWrapper();
  const targetUrl = `/employee/${employeeId}`;
  const response = await cafeEmployeesPut(targetUrl, employeeRequest);
  return response?.data;
};

/**
 * Call DELETE /employees/:employeeId to delete a employee instance in the database.
 * 
 * @param { string } employeeId employeeId of the instance to delete.
 * @returns List of employees from the given location (if provided), or list of all employees (if loction is not provided).
 */
async function deleteEmployee(employeeId?: string): Promise<EmployeesOperationResponse> { 
  const { cafeEmployeesDelete } = cafeEmployeesAxiosWrapper();
  const targetUrl = `/employee/${employeeId}`;
  const response = await cafeEmployeesDelete(targetUrl);
  return response?.data;
};

export { 
    getEmployeesList,
    addNewEmployee,
    updateEmployeeDetails,
    deleteEmployee,
};