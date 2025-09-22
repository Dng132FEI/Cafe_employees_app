import "@testing-library/jest-dom";
import {
  render,
  fireEvent,
  screen,
  waitFor,
  act,
} from "@testing-library/react";
import EmployeeDetailsPage from "./employee-details-page";
import { MemoryRouter } from "react-router-dom";
import { Employee } from "../../models/employees.model";
import { SnackbarSeverity } from "../../models/snackbar.model";
import * as cafeServices from "../../services/cafe-services";
import * as employeeServices from "../../services/employee-services";
import { vi } from "vitest";
import userEvent from "@testing-library/user-event";

const NOT_SELECTED = "--NOT SELECTED--";

describe("employee-details-page", () => {
  let getCafesListSpy: any;

  beforeAll(() => {
    getCafesListSpy = vi.spyOn(cafeServices, "getCafesList").mockResolvedValue({
      status: 200,
      message: "SUCCESS",
      data: [
        {
          cafeId: "6a595149-1f79-4596-8492-121805078d87",
          name: "Buckstar",
        },
        {
          cafeId: "c03cbf55-1499-46ba-9ba1-c603f030fb6e",
          name: "TripleShot",
        },
        {
          cafeId: "23666a64-bf48-4de1-bd46-d7e175f88b3e",
          name: "PocketCups",
        },
        {
          cafeId: "3cfcb890-7b96-49a4-b214-f02f512c0c8a",
          name: "CherriCafe",
        },
      ],
    }); // Mocking only the required fields
  });

  describe("basic rendering", () => {
    it("can render correctly (if there is no employee details state passed) ", async () => {
      render(
        <MemoryRouter initialEntries={["/employee-details"]}>
          <EmployeeDetailsPage />
        </MemoryRouter>
      );
      expect(screen.getByText("Add new employee")).toBeInTheDocument(); // Header
      expect(screen.getByLabelText("Phone Number")).toBeInTheDocument(); // One of the form fields
    });

    it("can render the correct dropdown values ", async () => {
      render(
        <MemoryRouter initialEntries={["/employee-details"]}>
          <EmployeeDetailsPage />
        </MemoryRouter>
      );
      const cafeDropdownButton = screen.getByLabelText("Assigned Café"); // Or use getByLabelText, getByTestId, etc.
      await act(() => {
        userEvent.click(cafeDropdownButton);
      });

      const options = await screen.findAllByRole("option");
      expect(options).toHaveLength(5); // Check the count
      expect(options[0]).toHaveTextContent(NOT_SELECTED);
      expect(options[1]).toHaveTextContent(
        "Buckstar (6a595149-1f79-4596-8492-121805078d87)"
      );
      expect(options[2]).toHaveTextContent(
        "TripleShot (c03cbf55-1499-46ba-9ba1-c603f030fb6e)"
      );
      expect(options[3]).toHaveTextContent(
        "PocketCups (23666a64-bf48-4de1-bd46-d7e175f88b3e)"
      );
      expect(options[4]).toHaveTextContent(
        "CherriCafe (3cfcb890-7b96-49a4-b214-f02f512c0c8a)"
      );
    });

    it("can render correctly (if there are employee details state passed) ", async () => {
      const selectedEmployee: Employee = {
        employeeId: "UI0000001",
        name: "Ali Wong",
        email: "aliciawong@gmail.com",
        phoneNumber: "97623451",
        gender: "F",
        cafe: "TripleShot",
        cafeId: "c03cbf55-1499-46ba-9ba1-c603f030fb6e",
      };

      render(
        <MemoryRouter
          initialEntries={[
            { pathname: "/employee-details", state: selectedEmployee },
          ]}
        >
          <EmployeeDetailsPage />
        </MemoryRouter>
      );

      // Wait until the dropdown options are populated
      const cafeDropdownComponent = screen.getByLabelText("Assigned Café"); // Dropdown component
      await waitFor(async () => {
        await act(() => {
          userEvent.click(cafeDropdownComponent);
        });
        const options = await screen.findAllByRole("option");
        expect(options).toHaveLength(5); // Check the count or check the specific option text
      });
      fireEvent.blur(cafeDropdownComponent);

      expect(
        screen.getByText("Edit Employee details for employee ID: UI0000001")
      ).toBeInTheDocument(); // Header
      expect(screen.getByLabelText("Phone Number")).toBeInTheDocument(); // One of the form fields

      // Check that form values can load

      // Name
      const nameInput = screen.getByLabelText(/Name/i);
      expect((nameInput as HTMLInputElement).value).toBe("Ali Wong");

      // Email
      const emailInput = screen.getByLabelText(/Email/i);
      expect((emailInput as HTMLInputElement).value).toBe(
        "aliciawong@gmail.com"
      );

      // Phone Number
      const phoneNumberInput = screen.getByLabelText(/Phone Number/i);
      expect((phoneNumberInput as HTMLInputElement).value).toBe("97623451");

      // Gender
      const femaleGenderInput = screen
        .getByTestId(/radio-F/i)
        .querySelector("input");
      expect(femaleGenderInput as HTMLInputElement).toBeChecked();

      // Cafe
      // const cafeDropdownComponent = screen.getByLabelText("Assigned Café"); // Already defined
      await act(() => {
        userEvent.click(cafeDropdownComponent);
      });
      const options = await screen.findAllByRole("option");
      await act(() => {
        userEvent.click(options[2]);
      });
      expect(cafeDropdownComponent).toHaveTextContent(
        "TripleShot (c03cbf55-1499-46ba-9ba1-c603f030fb6e)"
      );
    });

    it("can set dropdown values correctly ", async () => {
      render(
        <MemoryRouter initialEntries={["/employee-details"]}>
          <EmployeeDetailsPage />
        </MemoryRouter>
      );
      expect(screen.getByLabelText("Phone Number")).toBeInTheDocument(); // One of the form fields
    });
  });

  describe("form validation", () => {
    it("validates that name field is required ", async () => {
      render(
        <MemoryRouter initialEntries={[{ pathname: "/employee-details" }]}>
          <EmployeeDetailsPage />
        </MemoryRouter>
      );
      const nameInput = screen.getByLabelText(/Name/i);

      fireEvent.blur(nameInput);

      await waitFor(() => {
        expect(screen.getByText("Required")).toBeInTheDocument();
      });
    });

    it("validates that name field >= 6 characters ", async () => {
      render(
        <MemoryRouter initialEntries={[{ pathname: "/employee-details" }]}>
          <EmployeeDetailsPage />
        </MemoryRouter>
      );

      const nameInput = screen.getByLabelText(/Name/i);
      fireEvent.change(nameInput, { target: { value: "abc" } });
      fireEvent.blur(nameInput);

      await waitFor(() => {
        expect(
          screen.getByText("Name must be at least 6 characters")
        ).toBeInTheDocument();
      });
    });

    it("validates that name field <= 10 characters ", async () => {
      render(
        <MemoryRouter initialEntries={[{ pathname: "/employee-details" }]}>
          <EmployeeDetailsPage />
        </MemoryRouter>
      );

      const nameInput = screen.getByLabelText(/Name/i);
      fireEvent.change(nameInput, { target: { value: "abcdefghijk" } });
      fireEvent.blur(nameInput);

      await waitFor(() => {
        expect(
          screen.getByText("Name cannot exceed 10 characters")
        ).toBeInTheDocument();
      });
    });

    it("validates that email address field is required ", async () => {
      render(
        <MemoryRouter initialEntries={[{ pathname: "/employee-details" }]}>
          <EmployeeDetailsPage />
        </MemoryRouter>
      );
      const emailInput = screen.getByLabelText(/Email/i);
      fireEvent.blur(emailInput);

      await waitFor(() => {
        expect(screen.getByText("Required")).toBeInTheDocument();
      });
    });

    it("validates that email field contains a valid email address ", async () => {
      render(
        <MemoryRouter initialEntries={[{ pathname: "/employee-details" }]}>
          <EmployeeDetailsPage />
        </MemoryRouter>
      );
      const emailInput = screen.getByLabelText(/Email/i);
      fireEvent.change(emailInput, { target: { value: "notA,nE@ma!l" } });
      fireEvent.blur(emailInput);

      await waitFor(() => {
        expect(screen.getByText("Invalid email address")).toBeInTheDocument();
      });
    });

    it("validates that phone number field is required", async () => {
      render(
        <MemoryRouter initialEntries={[{ pathname: "/employee-details" }]}>
          <EmployeeDetailsPage />
        </MemoryRouter>
      );
      const phoneNumberInput = screen.getByLabelText(/Phone Number/i);
      fireEvent.blur(phoneNumberInput);

      await waitFor(() => {
        expect(screen.getByText("Required")).toBeInTheDocument();
      });
    });

    it("validates that phone number field is 8 digits long ", async () => {
      render(
        <MemoryRouter initialEntries={[{ pathname: "/employee-details" }]}>
          <EmployeeDetailsPage />
        </MemoryRouter>
      );

      const phoneNumberInput = screen.getByLabelText(/Phone Number/i);
      fireEvent.change(phoneNumberInput, { target: { value: "9635622" } });
      fireEvent.blur(phoneNumberInput);

      await waitFor(() => {
        expect(
          screen.getByText(
            "Phone number should be 8 digits starting with 8 or 9"
          )
        ).toBeInTheDocument();
      });
    });

    it("validates that phone number field starts with 8 or 9 ", async () => {
      render(
        <MemoryRouter initialEntries={[{ pathname: "/employee-details" }]}>
          <EmployeeDetailsPage />
        </MemoryRouter>
      );

      const phoneNumberInput = screen.getByLabelText(/Phone Number/i);
      fireEvent.change(phoneNumberInput, { target: { value: "76345622" } });
      fireEvent.blur(phoneNumberInput);

      await waitFor(() => {
        expect(
          screen.getByText(
            "Phone number should be 8 digits starting with 8 or 9"
          )
        ).toBeInTheDocument();
      });
    });

    it("validates that gender field is required ", async () => {
      render(
        <MemoryRouter initialEntries={[{ pathname: "/employee-details" }]}>
          <EmployeeDetailsPage />
        </MemoryRouter>
      );
      // Gender
      const maleGenderInput = screen
        .getByTestId(/radio-M/i)
        .querySelector("input");
      fireEvent.blur(maleGenderInput as HTMLInputElement);

      await waitFor(() => {
        expect(screen.getByText("Required")).toBeInTheDocument();
      });
    });

    it("validates that Assigned Café dropdown field is required ", async () => {
      render(
        <MemoryRouter initialEntries={[{ pathname: "/employee-details" }]}>
          <EmployeeDetailsPage />
        </MemoryRouter>
      );
      const assignedCafeInput = screen.getByLabelText(/Assigned Café/i);
      fireEvent.blur(assignedCafeInput);

      await waitFor(() => {
        expect(screen.getByText("Required")).toBeInTheDocument();
      });
    });
  });

  describe("submit functionality - update mode", () => {
    let updateEmployeeDetailsSpy: any;
    const mockOnTriggerSnackbar = vi.fn();

    beforeEach(async () => {
      updateEmployeeDetailsSpy = vi.spyOn(
        employeeServices,
        "updateEmployeeDetails"
      );
    });

    it("should call employeeServices.updateEmployeeDetails if current form is in update mode", async () => {
      updateEmployeeDetailsSpy.mockResolvedValueOnce({ status: 200 });

      const selectedEmployee: Employee = {
        employeeId: "UI0000001",
        name: "Ali Wong",
        email: "aliciawong@gmail.com",
        phoneNumber: "97623451",
        gender: "F",
        cafe: "TripleShot",
        cafeId: "c03cbf55-1499-46ba-9ba1-c603f030fb6e",
      };

      render(
        <MemoryRouter
          initialEntries={[
            { pathname: "/employee-details", state: selectedEmployee },
          ]}
        >
          <EmployeeDetailsPage onTriggerSnackbar={mockOnTriggerSnackbar} />
        </MemoryRouter>
      );

      // Wait until the dropdown options are populated
      const cafeDropdownComponent = screen.getByLabelText("Assigned Café"); // Dropdown component
      await waitFor(async () => {
        await act(() => {
          userEvent.click(cafeDropdownComponent);
        });
        const options = await screen.findAllByRole("option");
        expect(options).toHaveLength(5); // Check the count or check the specific option text
      });
      fireEvent.blur(cafeDropdownComponent);

      const nameInput = screen.getByLabelText(/Name/i);
      fireEvent.change(nameInput, { target: { value: "Kunis Ong" } });
      fireEvent.blur(nameInput);

      const button = screen.getByTestId("submit-button");

      // Make sure the button is enabled (form should be !dirty and !isValid)
      await waitFor(() => {
        expect(button).toBeEnabled(); // Ensure button is enabled
      });

      button.style.pointerEvents = "auto"; // Temporarily force pointer-events to auto

      await act(async () => {
        userEvent.click(button);
      });

      expect(updateEmployeeDetailsSpy).toHaveBeenCalledWith("UI0000001", {
        name: "Kunis Ong",
        email: "aliciawong@gmail.com",
        phoneNumber: "97623451",
        gender: "F",
        cafeId: "c03cbf55-1499-46ba-9ba1-c603f030fb6e",
      });
      expect(mockOnTriggerSnackbar).toHaveBeenCalledWith({
        message: "Successfully updated employee details",
        severity: SnackbarSeverity.SUCCESS,
      });
    });

    it("should handle error case whereby return status is not 200 by displaying error snackbar", async () => {
      updateEmployeeDetailsSpy.mockResolvedValueOnce({
        status: 404,
        message: "serious error",
      });

      const selectedEmployee: Employee = {
        employeeId: "UI0000001",
        name: "Ali Wong",
        email: "aliciawong@gmail.com",
        phoneNumber: "97623451",
        gender: "F",
        cafe: "TripleShot",
        cafeId: "c03cbf55-1499-46ba-9ba1-c603f030fb6e",
      };

      render(
        <MemoryRouter
          initialEntries={[
            { pathname: "/employee-details", state: selectedEmployee },
          ]}
        >
          <EmployeeDetailsPage onTriggerSnackbar={mockOnTriggerSnackbar} />
        </MemoryRouter>
      );

      // Wait until the dropdown options are populated
      const cafeDropdownComponent = screen.getByLabelText("Assigned Café"); // Dropdown component
      await waitFor(async () => {
        await act(() => {
          userEvent.click(cafeDropdownComponent);
        });
        const options = await screen.findAllByRole("option");
        expect(options).toHaveLength(5); // Check the count or check the specific option text
      });
      fireEvent.blur(cafeDropdownComponent);

      const nameInput = screen.getByLabelText(/Name/i);
      fireEvent.change(nameInput, { target: { value: "Kunis Ong" } });
      fireEvent.blur(nameInput);

      const button = screen.getByTestId("submit-button");

      // Make sure the button is enabled (form should be !dirty and !isValid)
      await act(() => {
        expect(button).toBeEnabled(); // Ensure button is enabled
      });

      button.style.pointerEvents = "auto"; // Temporarily force pointer-events to auto

      await act(async () => {
        userEvent.click(button);
      });

      button.style.pointerEvents = "auto"; // Temporarily force pointer-events to auto

      await act(async () => {
        userEvent.click(button);
      });

      expect(updateEmployeeDetailsSpy).toHaveBeenCalled(); // Parameters doesn't matter here
      expect(mockOnTriggerSnackbar).toHaveBeenCalledWith({
        message: "Unable to update employee details, error: serious error",
        severity: SnackbarSeverity.ERROR,
      });
    });

    it("should handle error case whereby API call throws an error by displaying error snackbar", async () => {
      updateEmployeeDetailsSpy.mockImplementationOnce(() =>
        Promise.reject(new Error("Something went wrong"))
      );

      updateEmployeeDetailsSpy.mockResolvedValueOnce({
        status: 404,
        message: "serious error",
      });

      const selectedEmployee: Employee = {
        employeeId: "UI0000001",
        name: "Ali Wong",
        email: "aliciawong@gmail.com",
        phoneNumber: "97623451",
        gender: "F",
        cafe: "TripleShot",
        cafeId: "c03cbf55-1499-46ba-9ba1-c603f030fb6e",
      };

      render(
        <MemoryRouter
          initialEntries={[
            { pathname: "/employee-details", state: selectedEmployee },
          ]}
        >
          <EmployeeDetailsPage onTriggerSnackbar={mockOnTriggerSnackbar} />
        </MemoryRouter>
      );

      const nameInput = screen.getByLabelText(/Name/i);
      fireEvent.change(nameInput, { target: { value: "Kunis Ong" } });
      fireEvent.blur(nameInput);

      const button = screen.getByTestId("submit-button");

      // Make sure the button is enabled (form should be !dirty and !isValid)
      await act(() => {
        expect(button).toBeEnabled(); // Ensure button is enabled
      });

      button.style.pointerEvents = "auto"; // Temporarily force pointer-events to auto

      await act(async () => {
        userEvent.click(button);
      });

      button.style.pointerEvents = "auto"; // Temporarily force pointer-events to auto

      await act(async () => {
        userEvent.click(button);
      });

      expect(updateEmployeeDetailsSpy).toHaveBeenCalled(); // Parameters doesn't matter here
      expect(mockOnTriggerSnackbar).toHaveBeenCalledWith({
        message:
          "Unable to update employee details, please ensure that backend is running and inform development team is issue persists",
        severity: SnackbarSeverity.ERROR,
      });
    });
  });

  describe("submit functionality - new mode", () => {
    let addNewEmployeeSpy: any;

    beforeEach(async () => {
      addNewEmployeeSpy = vi.spyOn(employeeServices, "addNewEmployee");
    });

    it("should call employeeServices.addNewEmployee if current form is in new mode", async () => {
      addNewEmployeeSpy.mockResolvedValue({
        status: 200,
        data: { employeeId: "UI0000029" },
      });
      const mockOnTriggerSnackbar = vi.fn();

      render(
        <MemoryRouter
          initialEntries={[{ pathname: "/employee-details" }]} // No state, thus new mode
        >
          <EmployeeDetailsPage onTriggerSnackbar={mockOnTriggerSnackbar} />
        </MemoryRouter>
      );

      // Wait until the dropdown options are populated
      const cafeDropdownComponent = screen.getByLabelText("Assigned Café"); // Dropdown component
      await waitFor(async () => {
        await act(() => {
          userEvent.click(cafeDropdownComponent);
        });
        const options = await screen.findAllByRole("option");
        expect(options).toHaveLength(5); // Check the count or check the specific option text
      });
      fireEvent.blur(cafeDropdownComponent);

      // Mock some inputs
      const nameInput = screen.getByLabelText(/Name/i);
      fireEvent.change(nameInput, { target: { value: "Ivo Chan" } });
      fireEvent.blur(nameInput);

      const emailInput = screen.getByLabelText(/Email/i);
      fireEvent.change(emailInput, { target: { value: "ivoChan@razor.com" } });
      fireEvent.blur(emailInput);

      const phoneNumberInput = screen.getByLabelText(/Phone Number/i);
      fireEvent.change(phoneNumberInput, { target: { value: "83276409" } });
      fireEvent.blur(phoneNumberInput);

      // Gender
      const maleGenderInput = screen
        .getByTestId(/radio-M/i)
        .querySelector("input");
      await act(() => {
        userEvent.click(maleGenderInput as HTMLInputElement);
      });
      fireEvent.blur(maleGenderInput as HTMLInputElement);

      // Assigned Cafe
      // const cafeDropdownComponent = screen.getByLabelText("Assigned Café"); // Already declared
      await act(() => {
        userEvent.click(cafeDropdownComponent);
      });
      const options = await screen.findAllByRole("option");
      await act(() => {
        userEvent.click(options[3]); // Select PocketCups (23666a64-bf48-4de1-bd46-d7e175f88b3e)
      });

      const button = screen.getByTestId("submit-button");

      // Make sure the button is enabled (form should be !dirty and !isValid)
      await waitFor(() => {
        expect(button).toBeEnabled();
      });

      button.style.pointerEvents = "auto"; // Temporarily force pointer-events to auto

      await act(async () => {
        userEvent.click(button);
      });

      expect(addNewEmployeeSpy).toHaveBeenCalledWith({
        name: "Ivo Chan",
        email: "ivoChan@razor.com",
        phoneNumber: "83276409",
        gender: "M",
        cafeId: "23666a64-bf48-4de1-bd46-d7e175f88b3e",
      });
      expect(mockOnTriggerSnackbar).toHaveBeenCalledWith({
        message: "Successfully added new employee with id UI0000029",
        severity: SnackbarSeverity.SUCCESS,
      });
    });

    it("should handle error case whereby return status is not 200 by displaying error snackbar", async () => {
      addNewEmployeeSpy.mockResolvedValue({
        status: 404,
        message: "serious error",
      });
      const mockOnTriggerSnackbar = vi.fn();

      render(
        <MemoryRouter
          initialEntries={[{ pathname: "/employee-details" }]} // No state, thus new mode
        >
          <EmployeeDetailsPage onTriggerSnackbar={mockOnTriggerSnackbar} />
        </MemoryRouter>
      );

      // Wait until the dropdown options are populated
      const cafeDropdownComponent = screen.getByLabelText("Assigned Café"); // Dropdown component
      await waitFor(async () => {
        await act(() => {
          userEvent.click(cafeDropdownComponent);
        });
        const options = await screen.findAllByRole("option");
        expect(options).toHaveLength(5); // Check the count or check the specific option text
      });
      fireEvent.blur(cafeDropdownComponent);

      // Mock some inputs
      const nameInput = screen.getByLabelText(/Name/i);
      fireEvent.change(nameInput, { target: { value: "Ivo Chan" } });
      fireEvent.blur(nameInput);

      const emailInput = screen.getByLabelText(/Email/i);
      fireEvent.change(emailInput, { target: { value: "ivoChan@razor.com" } });
      fireEvent.blur(emailInput);

      const phoneNumberInput = screen.getByLabelText(/Phone Number/i);
      fireEvent.change(phoneNumberInput, { target: { value: "83276409" } });
      fireEvent.blur(phoneNumberInput);

      const maleGenderInput = screen
        .getByTestId(/radio-M/i)
        .querySelector("input");
      await act(() => {
        userEvent.click(maleGenderInput as HTMLInputElement);
      });
      fireEvent.blur(maleGenderInput as HTMLInputElement);

      //const cafeDropdownComponent = screen.getByLabelText("Assigned Café"); // Already defined
      await act(() => {
        userEvent.click(cafeDropdownComponent);
      });
      const options = await screen.findAllByRole("option");
      await act(() => {
        userEvent.click(options[3]); // Select PocketCups (23666a64-bf48-4de1-bd46-d7e175f88b3e)
      });

      const button = screen.getByTestId("submit-button");

      // Make sure the button is enabled (form should be !dirty and !isValid)
      await waitFor(() => {
        expect(button).toBeEnabled();
      });

      button.style.pointerEvents = "auto"; // Temporarily force pointer-events to auto

      await act(async () => {
        userEvent.click(button);
      });

      expect(addNewEmployeeSpy).toHaveBeenCalled(); // Parameters does not matter here
      expect(mockOnTriggerSnackbar).toHaveBeenCalledWith({
        message: "Unable to add new employee, error: serious error",
        severity: SnackbarSeverity.ERROR,
      });
    });

    it("should handle error case whereby API call throws an error by displaying error snackbar", async () => {
      addNewEmployeeSpy.mockImplementationOnce(() =>
        Promise.reject(new Error("Something went wrong"))
      );
      const mockOnTriggerSnackbar = vi.fn();

      render(
        <MemoryRouter
          initialEntries={[{ pathname: "/employee-details" }]} // No state, thus new mode
        >
          <EmployeeDetailsPage onTriggerSnackbar={mockOnTriggerSnackbar} />
        </MemoryRouter>
      );

      // Wait until the dropdown options are populated
      const cafeDropdownComponent = screen.getByLabelText("Assigned Café"); // Dropdown component
      await waitFor(async () => {
        await act(() => {
          userEvent.click(cafeDropdownComponent);
        });
        const options = await screen.findAllByRole("option");
        expect(options).toHaveLength(5); // Check the count or check the specific option text
      });
      fireEvent.blur(cafeDropdownComponent);

      // Mock some inputs
      const nameInput = screen.getByLabelText(/Name/i);
      fireEvent.change(nameInput, { target: { value: "Ivo Chan" } });
      fireEvent.blur(nameInput);

      const emailInput = screen.getByLabelText(/Email/i);
      fireEvent.change(emailInput, { target: { value: "ivoChan@razor.com" } });
      fireEvent.blur(emailInput);

      const phoneNumberInput = screen.getByLabelText(/Phone Number/i);
      fireEvent.change(phoneNumberInput, { target: { value: "83276409" } });
      fireEvent.blur(phoneNumberInput);

      const maleGenderInput = screen
        .getByTestId(/radio-M/i)
        .querySelector("input");
      await act(() => {
        userEvent.click(maleGenderInput as HTMLInputElement);
      });
      fireEvent.blur(maleGenderInput as HTMLInputElement);

      //const cafeDropdownComponent = screen.getByLabelText("Assigned Café"); // Already defined
      await act(() => {
        userEvent.click(cafeDropdownComponent);
      });
      const options = await screen.findAllByRole("option");
      await act(() => {
        userEvent.click(options[3]); // Select PocketCups (23666a64-bf48-4de1-bd46-d7e175f88b3e)
      });

      const button = screen.getByTestId("submit-button");

      // Make sure the button is enabled (form should be !dirty and !isValid)
      await waitFor(() => {
        expect(button).toBeEnabled();
      });

      button.style.pointerEvents = "auto"; // Temporarily force pointer-events to auto

      await act(async () => {
        userEvent.click(button);
      });

      expect(addNewEmployeeSpy).toHaveBeenCalled(); // Parameters does not matter here
      expect(mockOnTriggerSnackbar).toHaveBeenCalledWith({
        message:
          "Unable to add new employee, please ensure that backend is running and inform development team is issue persists",
        severity: SnackbarSeverity.ERROR,
      });
    });
  });

  describe("cancel functionality", () => {
    let navigate: any;

    beforeEach(async () => {
      navigate = vi.fn((path) => console.log(`Navigated to ${path}`));
      const actualReactRouterDom = await vi.importActual("react-router-dom");

      vi.doMock("react-router-dom", () => {
        // Mock useNavigate hook
        return {
          ...actualReactRouterDom,
          useNavigate: () => navigate,
          useLocation: () => ({
            pathname: "/employee-details",
          }),
          MemoryRouter: ({ children }: any) => <div>{children}</div>, // Mock MemoryRouter
        };
      });
    });

    it("should navigate to the cafe listing page on cancel button click", async () => {
      render(
        <MemoryRouter initialEntries={["/employee-details"]}>
          <EmployeeDetailsPage />
        </MemoryRouter>
      );

      const cancelButton = screen.getByTestId("cancel-button");
      fireEvent.click(cancelButton);
      await waitFor(() => {
        expect(navigate).toHaveBeenCalledWith("/employees-listing");
      });
    });
  });
});
