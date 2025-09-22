import cafeEmployeesAxiosWrapper from "./axios-wrapper";
import { CafeRequest } from "../models/cafes.model";

/**
 * Call GET /cafes?location=<location> to return the list of all cafes if location is provided,
 * or return the list of cafes from the provided location.
 * 
 * @param { string } location Optional parameter - to filter return list by location field.
 * @returns List of cafes from the given location (if provided), or list of all cafes (if loction is not provided).
 */
async function getCafesList(location?: string) { // Convert temperatures to celsius for now
  const { cafeEmployeesGet } = cafeEmployeesAxiosWrapper();
  if (location) {
    const targetUrl = `/cafes?location=${location}`;
    const response = await cafeEmployeesGet(targetUrl);
    return response?.data;
  } else {
    const targetUrl = `/cafes`;
    const response = await cafeEmployeesGet(targetUrl);
    return response?.data;
  }

};

/**
 * Call POST /cafes to add a new cafe instance. The id is auto-populated by backend.
 * 
 * @param { CafeRequest } cafeRequest Details of the new cafe to be added.
 * @returns Object containing the new cafe instance added (includes id in uuid format).
 */
async function addNewCafe(cafeRequest: CafeRequest) { // Convert temperatures to celsius for now
  const { cafeEmployeesPost } = cafeEmployeesAxiosWrapper();
  const targetUrl = `/cafe`;
  const response = await cafeEmployeesPost(targetUrl, cafeRequest);
  return response?.data;
};

/**
 * Call PUT /cafes to update information about a cafe. The cafeId is auto-populated by backend.
 * 
 * @param { string } cafeId cafeId of the instance to update.
 * @param { CafeRequest } cafeRequest Updated cafe details.
 * @returns Object containing updated details for the cafe
 */
async function updateCafeDetails(cafeId: string, cafeRequest: CafeRequest) { // Convert temperatures to celsius for now
  const { cafeEmployeesPut } = cafeEmployeesAxiosWrapper();
  const targetUrl = `/cafe/${cafeId}`;
  const response = await cafeEmployeesPut(targetUrl, cafeRequest);
  return response?.data;
};

/**
 * Call DELETE /cafes to delete a cafe instance in the database.
 * 
 * @param { string } cafeId cafeId of the instance to delete.
 * @returns List of cafes from the given location (if provided), or list of all cafes (if loction is not provided).
 */
async function deleteCafe(cafeId?: string) { // Convert temperatures to celsius for now
  const { cafeEmployeesDelete } = cafeEmployeesAxiosWrapper();
  const targetUrl = `/cafe/${cafeId}`;
  const response = await cafeEmployeesDelete(targetUrl);
  return response?.data;
};

export {
  getCafesList,
  addNewCafe,
  updateCafeDetails,
  deleteCafe,
};