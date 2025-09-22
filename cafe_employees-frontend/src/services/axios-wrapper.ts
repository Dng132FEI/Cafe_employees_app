import axios from "axios";

const portNumber = 9443

const cafeEmployeesAxiosWrapper = () => {

  const cafeEmployeesAxios = axios.create({
    baseURL: `http://localhost:${ portNumber }` // Change port numbers according here if needed
  });

  // Configure axios instance request handling
  cafeEmployeesAxios.interceptors.request.use(
    (request: any) => request,
    (error: any) => Promise.reject(error)
  );

  // Configure axios instance response handling
  cafeEmployeesAxios.interceptors.response.use(
    (request: any) => request,
    (error: any) => Promise.reject(error)
  );

  // GET API
  const cafeEmployeesGet = async (path: any) => {
    return await cafeEmployeesAxios.get(path);
  };

  // POST API
  const cafeEmployeesPost = async (path: any, reqBody = {}) => {
    return await cafeEmployeesAxios.post(path, reqBody);
  };

  // PUT API
  const cafeEmployeesPut = async (path: any, reqBody = {}) => {
    return await cafeEmployeesAxios.put(path, reqBody);
  };

  // DELETE API
  const cafeEmployeesDelete = async (path: any, reqBody = {}) => {
    return await cafeEmployeesAxios.delete(path, reqBody);
  };

  return { 
    cafeEmployeesGet,
    cafeEmployeesPost,
    cafeEmployeesPut,
    cafeEmployeesDelete
  };

}

export default cafeEmployeesAxiosWrapper;
