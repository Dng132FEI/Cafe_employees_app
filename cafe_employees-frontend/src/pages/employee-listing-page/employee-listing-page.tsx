import React, { useEffect, useState, useMemo } from "react";
import { AgGridReact } from "ag-grid-react";
import { AllCommunityModule, ModuleRegistry } from "ag-grid-community";
import { useNavigate, useLocation } from "react-router-dom";
import { Employee } from "../../models/employees.model";
import { Cafe } from "../../models/cafes.model";

import Button from "@mui/material/Button";
import Select from "@mui/material/Select";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import Typography from "@mui/material/Typography";

import DeleteButtonRenderer from "../../components/delete-button-renderer/delete-button-renderer";
import EditButtonRenderer from "../../components/edit-button-renderer/edit-button-renderer";
import * as employeeServices from "../../services/employee-services";

import "./employee-listing-page.scss";
import { SelectChangeEvent } from "@mui/material";

const PAGINATION_PAGE_SIZE = 10;

const NO_FILTER = "--NO FILTER--";

// AgGridReact: Register all Community features
ModuleRegistry.registerModules([AllCommunityModule]);

/**
 * Employee Listing Page
 */
const EmployeeListingPage: React.FC<any> = ({ onTriggerSnackbar }) => {
  /** For routing */
  const location = useLocation();
  const navigate = useNavigate();

  /** Column definitions for Employee listing table */
  const [colDefs] = useState<any>([
    { field: "employeeId", headerName: "Employee ID", width: 150 },
    { field: "name", width: 220 },
    { field: "email", width: 250 },
    { field: "phoneNumber", width: 150 },
    { field: "gender", width: 100 },
    { field: "cafe", headerName: "Café", minWidth: 240 },
    {
      headerName: "Delete",
      cellRenderer: DeleteButtonRenderer,
      cellRendererParams: {
        onDelete: (employee: Employee) => deleteEmployee(employee),
      },
      width: 80,
    },
    {
      headerName: "Edit",
      cellRenderer: EditButtonRenderer,
      cellRendererParams: {
        onEdit: (employee: Employee) => editEmployee(employee),
      },
      width: 80,
    },
  ]);

  /** AgGridReact's gridOptions for formatting */
  const [gridOptions] = useState<any>({
    domLayout: "autoHeight",
    autoSizeStrategy: {
      //type: "fitCellContents",
      onGridReady: (params: any) => {
        params.api.sizeColumnsToFit(); // Call sizeColumnsToFit when the grid is ready
      },
    },
  });

  /** List of employees to be displayed in the listing table */
  const [employeesList, setEmployeesList] = useState<Employee[]>([]);

  /** Loading state toggle */
  const [isLoading, setIsLoading] = useState<boolean>(true);

  /** Is cafe filter dropdown initialization done boolean indicator */
  const [cafeFilterDropdownInitDone, setCafeFilterDropdownInitDone] =
    useState<boolean>(false);

  /** For filtering employees based on which cafe the employee is working for */
  const [cafeFilterDropdowns, setCafeFilterDropdowns] = useState<
    { label: string; value: string }[]
  >([]);

  /** Selected cafe dropdown value */
  const [selectedCafeFilter, setSelectedCafeFilter] = useState<string>("");

  /* For rendering AgGridReact */
  const containerStyle = useMemo(() => ({ width: "100%", height: "100%" }), []);
  const gridStyle = useMemo(() => ({ height: "100%", width: "100%" }), []);

  /**
   * Fetch complete employees list on page load
   */
  useEffect(() => {
    const cafeDetails: Cafe | null = location.state || null;
    if (cafeDetails) {
      fetchEmployeesByCafe(cafeDetails.cafeId);
      setSelectedCafeFilter(cafeDetails.cafeId);
    } else {
      fetchEmployees();
    }
    // eslint-disable-next-line
  }, []);

  /**
   * Fetch complete employees list on page load
   */
  useEffect(() => {
    /**
     * Initialize the cafe filter dropdown after first fetching employees.
     * The filter dropdown should contain list of unique cafes (by cafe id).
     */
    const initCafeFilterIfNotDone = async () => {
      if (!cafeFilterDropdownInitDone && employeesList.length) {
        let newCafeFilterDropdowns: { label: string; value: string }[] = [];
        let includedCafeIds: string[] = [];
        newCafeFilterDropdowns.push({
          label: NO_FILTER,
          value: "",
        });
        employeesList.forEach((employee) => {
          if (!includedCafeIds.includes(employee.cafeId)) {
            includedCafeIds.push(employee.cafeId);
            newCafeFilterDropdowns.push({
              label: employee.cafe,
              value: employee.cafeId,
            });
          }
        });
        setCafeFilterDropdowns(newCafeFilterDropdowns);
        setCafeFilterDropdownInitDone(true);
      }
    };
    initCafeFilterIfNotDone();
  }, [employeesList, cafeFilterDropdownInitDone]);

  /**
   * Make an API call to obtain the full list of employees from backend.
   */
  const fetchEmployees = async () => {
    setIsLoading(true);
    employeeServices
      .getEmployeesList()
      .then((res) => {
        if (res?.status === 200) {
          setEmployeesList(res?.data || []);
        } else {
          onTriggerSnackbar({
            message:
              "Unable to fetch employees list, error: " + (res?.message || ""),
            severity: "error",
          });
        }
        setIsLoading(false);
      })
      .catch((err) => {
        console.error("Fetch employees error: " + err);
        onTriggerSnackbar({
          message:
            "Unable to fetch employees list, please ensure that backend is running and inform development team is issue persists",
          severity: "error",
        });
      });
  };

  /**
   * Make an API call to obtain the list of employees working at the cafe with the
   * given cafeId.
   * If cafeId is empty string (no filter is applied), call fetchEmployees() to
   * fetch the full list of employees instead.
   */
  const fetchEmployeesByCafe = async (cafeId: string) => {
    if (cafeId) {
      setIsLoading(true);
      employeeServices
        .getEmployeesList(cafeId)
        .then((res) => {
          if (res?.status === 200) {
            setEmployeesList(res?.data);
            setIsLoading(false);
          } else {
            onTriggerSnackbar({
              message:
                "Unable to fetch employees list, error: " +
                (res?.message || ""),
              severity: "error",
            });
          }
        })
        .catch((err) => {
          console.error("Fetch employees error: " + err);
          onTriggerSnackbar({
            message:
              "Unable to fetch employees list, please ensure that backend is running and inform development team is issue persists",
            severity: "error",
          });
        });
    } else {
      fetchEmployees();
    }
  };

  /**
   * When the user clicks on the delete button within a table row in
   * the UI, call the API to delete the employee from the database.
   * Refresh the page to reload the table after that.
   */
  const deleteEmployee = async (employee: Employee) => {
    employeeServices
      .deleteEmployee(employee.employeeId)
      .then((res) => {
        if (
          res?.status === 200 &&
          res?.data?.employeeId === employee?.employeeId
        ) {
          window.location.reload(); // Refresh the page to reload table.
        } else {
          onTriggerSnackbar({
            message: "Unable to delete employee: " + (res?.message || ""),
            severity: "error",
          });
        }
      })
      .catch((err) => {
        console.error("Delete employees error: " + err);
        onTriggerSnackbar({
          message:
            "Unable to delete employee, please ensure that backend is running and inform development team is issue persists",
          severity: "error",
        });
      });
  };

  /**
   * When the user clicks on the edit button, navigate to the employee
   * details page and pass employee details through state.
   */
  const editEmployee = async (employee: Employee) => {
    navigate("/employee-details", { state: employee });
  };

  /**
   * When the user clicks on the add new button, navigate to the employee
   * details page, but do not pass any state.
   */
  const handleAddNew = async () => {
    navigate("/employee-details");
  };

  /**
   * Handler for value change in location filter dropdown.
   * @param { SelectChangeEvent } event Dropdown change event emit
   */
  const handleCafeFilterChange = async (event: SelectChangeEvent) => {
    fetchEmployeesByCafe(event.target.value);
    setSelectedCafeFilter(event.target.value);
  };

  return (
    <div className="employee-listing-page">
      <Typography
        variant="h5"
        align="left"
        marginBottom={5}
        sx={{ "text-decoration": "underline" }}
      >
        Employees listing
      </Typography>
      <div className="employee-listing-page__button-container">
        <Button
          size="small"
          variant="contained"
          sx={{ height: 40, margin: 1, padding: 2 }}
          onClick={handleAddNew}
        >
          + Add new employee
        </Button>
        <FormControl sx={{ m: 1, minWidth: 120 }} size="small">
          <Select
            displayEmpty
            labelId="employee-listing-page__cafe-filter"
            id="cafe-filter"
            value={selectedCafeFilter}
            onChange={handleCafeFilterChange}
            renderValue={(selected) => {
              if (selected.length === 0) {
                return <em>Filter by Cafe</em>; // Your placeholder text
              }
              return (
                cafeFilterDropdowns.find(
                  (cafeDropdown) => cafeDropdown.value === selected
                )?.label || ""
              );
            }}
          >
            {cafeFilterDropdowns.map((cafeDropdown) => (
              <MenuItem value={cafeDropdown.value} key={cafeDropdown.value}>
                {cafeDropdown.label}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </div>
      <div className="employee-listing-page__table-container">
        <div style={containerStyle}>
          <div style={gridStyle}>
            <AgGridReact
              rowData={employeesList}
              columnDefs={colDefs}
              loading={isLoading}
              pagination={true}
              paginationPageSize={PAGINATION_PAGE_SIZE}
              paginationPageSizeSelector={[PAGINATION_PAGE_SIZE]}
              gridOptions={gridOptions}
            ></AgGridReact>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmployeeListingPage;
