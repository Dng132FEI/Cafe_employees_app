export type Employee = {
    employeeId: string;
    name: string;
    email: string;
    phoneNumber: string;
    gender: string;
    cafeId: string;
    cafe: string;
};

export type EmployeeRequest = Omit<Employee, "employeeId">;

export type GetEmployeesResponse = {
    status: Number;
    message: string;
    data: Employee[];
};

export type EmployeesOperationResponse = {
    status: Number;
    message: string;
    data: Employee;
};


