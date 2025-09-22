export type Employee = {
  employeeId: string;
  name: string;
  email: string;
  phoneNumber: string;
  gender: string;
  cafeId: string;
  cafe: string;
};

export type EmployeeRequest = Omit<Employee, 'employeeId'>;

export type DBEmployee = {
  id: string;
  name: string;
  email_address: string;
  phone_number: string;
  gender: string;
  cafe_id: string;
  days_worked: string;
};

// Contains cafe name (added for users' convenience)
export type DBEmployeeGet = DBEmployee & {
  cafe_name: string;
};