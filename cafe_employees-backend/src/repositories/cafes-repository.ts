import { pool } from "../db/db.ts"

/**
 * Get list of all cafes sorted by number of employees working
 * for that cafe in descending order.
 * 
 * @returns List of objects containing details for all cafes sorted by 
 * number of employees working for that cafe in descending order.
 */
export const getAllCafes = async () => {
  const result = await pool.query(
    "SELECT cafe.* " +
    "FROM cafe LEFT JOIN employees ON cafe.id = employees.cafe_id " +
    "GROUP BY cafe.id " +
    "ORDER BY COUNT(employees.cafe_id) DESC"
  );
  return result.rows;
};

/**
 * Get list of cafes in a certain location sorted by number of employees working
 * for that cafe in descending order.
 * 
 * @param location Input location from API call params
 * @returns List of objects containing details for all cafes sorted by 
 * number of employees working for that cafe in descending order.
 */
export const getCafesByLocation = async (location: string) => {
  const result = await pool.query(
    "SELECT cafe.* " +
    "FROM cafe LEFT JOIN employees ON cafe.id = employees.cafe_id " +
    "WHERE cafe.location = $1 " +
    "GROUP BY cafe.id " +
    "ORDER BY COUNT(employees.cafe_id) DESC",
    [location]
  );
  return result.rows;
};

/**
 * Add a new cafe based on inputs from API call.
 * 
 * @param name Input name from API call request body
 * @param description Input description from API call request body
 * @param location Input location from API call request body
 * @param logo Input logo from API call request body (blob)
 */
export const addNewCafe = async (name: string, description: string, location: string, logoFileName: string, logo: string) => {
  const result = await pool.query(
    "INSERT INTO cafe (id, name, description, location, logo_file_name, logo)" +
    "VALUES (gen_random_uuid(), $1, $2, $3, $4, $5) " +
    "RETURNING *",
    [name, description, location, logoFileName, logo]
  );
  return result.rows[0];
};

/**
 * Update cafe details in the database given id and new cafe details saved
 * by the user.
 * 
 * @param cafeId Identifier id of the cafe to be updated.
 * @param name Input name from API call request body
 * @param description Input description from API call request body
 * @param location Input location from API call request body
 * @param logo Input logo from API call request body (blob)
 */
export const updateCafeDetails = async (cafeId: string, name: string, description: string, location: string, logoFileName: string, logo: string) => {
  const result = await pool.query(
    "UPDATE cafe " +
    "SET name = $1, description = $2, location = $3, logo_file_name=$4, logo = $5 " +
    "WHERE id = $6 " +
    "RETURNING *",
    [name, description, location, logoFileName, logo, cafeId]
  );
  return result.rows[0];
};

/**
 * Delete cafe details in the database given cafe id.
 * ON DELETE CASCADE constraint in the employees table will delete
 * all employees working for the cafe too!
 * 
 * @param id Identifier id of the cafe to be updated.
 */
export const deleteCafe = async (cafeId: string) => {
  const result = await pool.query(
    "DELETE FROM cafe " +
    "WHERE id = $1 " +
    "RETURNING *",
    [cafeId]
  );
  return result.rows[0];
};

/**
 * Helper SQL query to check if a cafe id exists in the database.
 * Implemented to prevent problematic SQL queries due to the user trying to 
 * insert an employee with a cafe_id that does not exist, or due to the user
 * trying to update employee cafe_id to one that does not exist.
 * 
 * @returns Boolean value to tell us whether a cafe id exists in the database. 
 */
export const checkExistenceOfCafe = async (cafeId: string) => {
  const result = await pool.query(
    "SELECT EXISTS (SELECT 1 FROM cafe WHERE cafe.id = $1)",
    [cafeId]
  );
  return result;
};
