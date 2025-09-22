import { pool } from "../db/db.ts"

/**
 * Get list of all employees sorted by number of days worked
 * (current date - start date) in descending order.
 * 
 * @returns List of objects containing details for all employees sorted by 
 * number of days worked (current date - start date) in descending order
 */
export const getAllEmployees = async () => {
  const result = await pool.query(
    "SELECT employees.*, cafe.name AS cafe_name, current_date - start_date AS days_worked " +  
    "FROM employees JOIN cafe ON employees.cafe_id = cafe.id " +
    "ORDER BY days_worked DESC "
  );
  return result.rows;
};

/**
 * Get list of all employees working for a particular cafe sorted by number 
 * of days worked (current date - start date) in descending order.
 * 
 * @param cafeId Identifier id of the cafe to be filtered
 * @returns List of objects containing details for all employees working for the given cafe
 * sorted by number of days worked (current date - start date) in descending order
 */
export const getEmployeesByCafe = async (cafeId: string) => {
  const result = await pool.query(
    "SELECT employees.*, cafe.name AS cafe_name, current_date - start_date AS days_worked " +
    "FROM employees JOIN cafe ON employees.cafe_id = cafe.id " +
    "WHERE cafe_id = $1 " +
    "ORDER BY days_worked DESC",
    [cafeId]
  );
  return result.rows;
};

/**
 * Get the next valid UID (largest UID in the database + 1).
 * @returns Next valid UID (largest UID + 1)
 */
const getNextValidUid = async() => {
  const highestUidData = await pool.query(
    "SELECT id FROM employees ORDER BY id DESC LIMIT 1"
  );
  const nextUidNumber = Number(highestUidData.rows[0]?.id?.slice(2)) + 1;
  return "UI" + nextUidNumber.toString().padStart(7, '0');
};

/**
 * Add a new employee based on inputs from API call. 
 * 
 * @param name Input name from API call request body
 * @param email Input email from API call request body
 * @param phoneNumber Input phoneNumber from API call request body
 * @param gender Input gender from API call request body
 * @param cafeId Input cafeId from API call request body
 */
export const addNewEmployee = async (name: string, email: string, phoneNumber: string, gender: string, cafeId: string) => {
  const nextValidUid = await getNextValidUid();
  const result = await pool.query(
    "INSERT INTO employees (id, name, email_address, phone_number, gender, cafe_id, start_date) " +
    "VALUES ($1, $2, $3, $4, $5, $6, current_date) " +
    "RETURNING *",
    [nextValidUid, name, email, phoneNumber, gender, cafeId]
  );
  return result.rows[0];
};

/**
 * Update employee details in the database given id and new employee details saved
 * by the user.
 * 
 * @param employeeId Identifier id of the target employee to update.
 * @param name Input name from API call request body
 * @param email Input email from API call request body
 * @param phoneNumber Input phoneNumber from API call request body
 * @param gender Input gender from API call request body
 * @param cafeId Input cafeId from API call request body
 */
export const updateEmployeeDetails = async (employeeId: string, name: string, email: string, phoneNumber: string, gender: string, cafeId: string) => {
  const result = await pool.query(
    "UPDATE employees " +
    "SET name = $1, email_address = $2, phone_number = $3, gender = $4, cafe_id = $5 " +
    "WHERE id = $6 " +
    "RETURNING *",
    [name, email, phoneNumber, gender, cafeId, employeeId]
  );
  return result.rows[0];
};

/**
 * Delete an employee given employee id.
 * 
 * @param employeeId Identifier id of the employee to be deleted from the database.
 */
export const deleteEmployee = async (employeeId: string) => {
  const result = await pool.query(
    "DELETE FROM employees " +
    "WHERE id = $1 " +
    "RETURNING *",
    [employeeId]
  );
  return result.rows[0];
};
