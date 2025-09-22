import { mockRequest, mockResponse } from "mock-req-res";
import * as employeesRepo from "../../repositories/employees-repository";
import { addNewEmployee, deleteEmployee, getEmployees, updateEmployeeDetails } from "./employees-controller";

const employeesData = [
    {
        id: "UI0000001",
        name: "Ali Wong",
        email_address: "aliciawong@gmail.com",
        phone_number: "97623451",
        gender: "F",
        cafe_name: "Buckstar",
        cafe_id: "6a595149-1f79-4596-8492-121805078d87",
    },
    {
        id: "UI0000002",
        name: "Bill Chen",
        email_address: "billycheng@yahoo.com",
        phone_number: "97623451",
        gender: "M",
        cafe_name: "Buckstar",
        cafe_id: "6a595149-1f79-4596-8492-121805078d87",
    }
];

jest.mock('../../repositories/employees-repository', () => ({
    getAllEmployees: jest.fn(() => employeesData),
    getEmployeesByCafe: jest.fn(() => employeesData),
    addNewEmployee: jest.fn(() => employeesData[0]),
    updateEmployeeDetails: jest.fn(() => employeesData[0]),
    deleteEmployee: jest.fn(() => employeesData[0]),
}));

describe("employees-controller ", () => {
    it("should be able to get full list of employees, GET /employees", async () => {
        const req = mockRequest({});
        const response: any = mockResponse();

        // Manually mock status and send
        const statusSpy = jest.fn().mockReturnValue(response);
        const jsonSpy = jest.fn();

        response.status = statusSpy;
        response.json = jsonSpy;

        await getEmployees(req, response, jest.fn());
        expect(employeesRepo.getAllEmployees).toHaveBeenCalled();

        expect(statusSpy).toHaveBeenCalledWith(200);
        expect(jsonSpy).toHaveBeenCalledWith({
            status: 200,
            message: "SUCCESS",
            data: employeesData.map(employee => {
                return {
                    employeeId: employee.id,
                    name: employee.name,
                    email: employee.email_address,
                    phoneNumber: employee.phone_number,
                    gender: employee.gender,
                    cafe: employee.cafe_name,
                    cafeId: employee.cafe_id,
                }
            })
        });
    });

    it("should be able to get list of employees given cafe query parameter, GET /employees?cafe=<cafe>", async () => {
        const req = mockRequest({ query: { cafe: "6a595149-1f79-4596-8492-121805078d87" } });
        const response: any = mockResponse();
        // Manually mock status and send methods
        const statusSpy = jest.fn().mockReturnValue(response);
        const jsonSpy = jest.fn();

        response.status = statusSpy;
        response.json = jsonSpy;

        await getEmployees(req, response, jest.fn());
        expect(employeesRepo.getEmployeesByCafe).toHaveBeenCalledWith("6a595149-1f79-4596-8492-121805078d87");
        expect(statusSpy).toHaveBeenCalledWith(200);
        expect(jsonSpy).toHaveBeenCalledWith({
            status: 200,
            message: "SUCCESS",
            data: employeesData.map(employee => {
                return {
                    employeeId: employee.id,
                    name: employee.name,
                    email: employee.email_address,
                    phoneNumber: employee.phone_number,
                    gender: employee.gender,
                    cafe: employee.cafe_name,
                    cafeId: employee.cafe_id,
                }
            })
        });
    });

    it("should be able to add a new employee instance, POST /employee", async () => {
        const req = mockRequest({
            body: {
                name: employeesData[0].name,
                email: employeesData[0].email_address,
                phoneNumber: employeesData[0].phone_number,
                gender: employeesData[0].gender,
                cafeId: employeesData[0].cafe_id,
            }
        });
        const response: any = mockResponse();
        // Manually mock status and send methods
        const statusSpy = jest.fn().mockReturnValue(response);
        const jsonSpy = jest.fn();

        response.status = statusSpy;
        response.json = jsonSpy;

        await addNewEmployee(req, response, jest.fn());
        expect(employeesRepo.addNewEmployee).toHaveBeenCalledWith(
            employeesData[0].name,
            employeesData[0].email_address,
            employeesData[0].phone_number,
            employeesData[0].gender,
            employeesData[0].cafe_id
        );
        expect(statusSpy).toHaveBeenCalledWith(200);
        expect(jsonSpy).toHaveBeenCalledWith({
            status: 200,
            message: "SUCCESS",
            data: {
                employeeId: employeesData[0].id,
                name: employeesData[0].name,
                email: employeesData[0].email_address,
                phoneNumber: employeesData[0].phone_number,
                gender: employeesData[0].gender,
                cafeId: employeesData[0].cafe_id,
            }
        });
    });

    it("should be able to update employee details, PUT /employee/:employeeId", async () => {
        const req = mockRequest({
            body: {
                name: employeesData[0].name,
                email: employeesData[0].email_address,
                phoneNumber: employeesData[0].phone_number,
                gender: employeesData[0].gender,
                cafeId: employeesData[0].cafe_id,
            },
            params: {
                employeeId: employeesData[0].id
            }
        });
        const response: any = mockResponse();
        // Manually mock status and send methods
        const statusSpy = jest.fn().mockReturnValue(response);
        const jsonSpy = jest.fn();

        response.status = statusSpy;
        response.json = jsonSpy;

        await updateEmployeeDetails(req, response, jest.fn());
        expect(employeesRepo.updateEmployeeDetails).toHaveBeenCalledWith(
            employeesData[0].id,
            employeesData[0].name,
            employeesData[0].email_address,
            employeesData[0].phone_number,
            employeesData[0].gender,
            employeesData[0].cafe_id
        );
        expect(statusSpy).toHaveBeenCalledWith(200);
        expect(jsonSpy).toHaveBeenCalledWith({
            status: 200,
            message: "SUCCESS",
            data: {
                employeeId: employeesData[0].id,
                name: employeesData[0].name,
                email: employeesData[0].email_address,
                phoneNumber: employeesData[0].phone_number,
                gender: employeesData[0].gender,
                cafeId: employeesData[0].cafe_id,
            }
        });
    });

    it("should delete an employee instance, DELETE /employee/:employeeId", async () => {
        const req = mockRequest({
            params: {
                employeeId: employeesData[0].id
            }
        });
        const response: any = mockResponse();
        // Manually mock status and send methods
        const statusSpy = jest.fn().mockReturnValue(response);
        const jsonSpy = jest.fn();

        response.status = statusSpy;
        response.json = jsonSpy;

        await deleteEmployee(req, response, jest.fn());
        expect(employeesRepo.deleteEmployee).toHaveBeenCalledWith(
            employeesData[0].id,
        );
        expect(statusSpy).toHaveBeenCalledWith(200);
        expect(jsonSpy).toHaveBeenCalledWith({
            status: 200,
            message: "SUCCESS",
            data: {
                employeeId: employeesData[0].id,
                name: employeesData[0].name,
                email: employeesData[0].email_address,
                phoneNumber: employeesData[0].phone_number,
                gender: employeesData[0].gender,
                cafeId: employeesData[0].cafe_id,
            }
        });
    });

});
