import React, { useEffect, useState, useMemo } from "react";
import { AgGridReact } from "ag-grid-react";
import { AllCommunityModule, ModuleRegistry } from "ag-grid-community";
import { useNavigate } from "react-router-dom";
import { Cafe } from "../../models/cafes.model";
import { SnackbarSeverity } from "../../models/snackbar.model";

import Button from "@mui/material/Button";
import Select from "@mui/material/Select";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";

import EmployeesButtonRenderer from "../../components/employees-button-renderer/employees-button-renderer";
import DeleteButtonRenderer from "../../components/delete-button-renderer/delete-button-renderer";
import EditButtonRenderer from "../../components/edit-button-renderer/edit-button-renderer";
import LogoRenderer from "../../components/logo-renderer/logo-renderer";
import * as cafeServices from "../../services/cafe-services";

import "./cafe-listing-page.scss";
import { SelectChangeEvent, Typography } from "@mui/material";

const PAGINATION_PAGE_SIZE = 10;

const NO_FILTER = "--NO FILTER--";

// AgGridReact: Register all Community features
ModuleRegistry.registerModules([AllCommunityModule]);

/**
 * Employee Listing Page
 */
const CafeListingPage: React.FC<any> = ({ onTriggerSnackbar }) => {
  /** For routing */
  const navigate = useNavigate();

  /** Column definitions for Employee listing table */
  const [colDefs] = useState<any>([
    {
      field: "cafeId",
      headerName: "Café ID",
      width: 320,
      cellClass: "cafe-listing-page__vertical-center-table-cell",
    },
    {
      field: "name",
      width: 220,
      cellClass: "cafe-listing-page__vertical-center-table-cell",
    },
    {
      field: "description",
      width: 400,
      wrapText: true,
      autoHeight: true,
      cellClass: "cafe-listing-page__vertical-center-table-cell",
    },
    {
      field: "logo",
      width: 200,
      wrapText: true,
      autoHeight: true,
      cellClass: "cafe-listing-page__vertical-center-table-cell",
      cellRenderer: LogoRenderer,
    },
    {
      headerName: "View Employees",
      width: 160,
      cellClass: "cafe-listing-page__vertical-center-table-cell",
      cellRenderer: EmployeesButtonRenderer,
      cellRendererParams: {
        onViewEmployees: (cafe: Cafe) => viewEmployees(cafe),
      },
    },
    {
      headerName: "Delete",
      width: 80,
      cellClass: "cafe-listing-page__vertical-center-table-cell",
      cellRenderer: DeleteButtonRenderer,
      cellRendererParams: {
        onDelete: (cafe: Cafe) => deleteCafe(cafe),
      },
    },
    {
      headerName: "Edit",
      cellClass: "cafe-listing-page__vertical-center-table-cell",
      cellRenderer: EditButtonRenderer,
      cellRendererParams: {
        onEdit: (cafe: Cafe) => editCafe(cafe),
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
  const [cafesList, setCafesList] = useState<Cafe[]>([]);

  /** Loading state toggle */
  const [isLoading, setIsLoading] = useState<boolean>(true);

  /** Is location filter dropdown initialization done boolean indicator */
  const [locationFilterDropdownInitDone, setLocationFilterDropdownInitDone] =
    useState<boolean>(false);

  /** For filtering cafes by location */
  const [locationFilterDropdowns, setLocationFilterDropdowns] = useState<
    { label: string; value: string }[]
  >([]);

  /** Selected location dropdown value */
  const [selectedLocationFilter, setSelectedLocationFilter] =
    useState<string>("");

  /* For rendering AgGridReact */
  const containerStyle = useMemo(() => ({ width: "100%", height: "100%" }), []);
  const gridStyle = useMemo(() => ({ height: "100%", width: "100%" }), []);

  /**
   * Fetch complete employees list on page load
   */
  useEffect(() => {
    fetchCafes();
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
    const initLocationFilterIfNotDone = async () => {
      if (!locationFilterDropdownInitDone && cafesList.length) {
        let newCafeFilterDropdowns: { label: string; value: string }[] = [];
        let includedLocations: string[] = [];
        newCafeFilterDropdowns.push({
          label: NO_FILTER,
          value: "",
        });
        cafesList.forEach((cafe) => {
          if (!includedLocations.includes(cafe.location)) {
            includedLocations.push(cafe.location);
            newCafeFilterDropdowns.push({
              label: cafe.location,
              value: cafe.location,
            });
          }
        });
        setLocationFilterDropdowns(newCafeFilterDropdowns);
        setLocationFilterDropdownInitDone(true);
      }
    };
    initLocationFilterIfNotDone();
  }, [cafesList, locationFilterDropdownInitDone]);

  /**
   * Make an API call to obtain the full list of employees from backend.
   */
  const fetchCafes = async () => {
    setIsLoading(true);
    cafeServices
      .getCafesList()
      .then((res) => {
        if (res?.status === 200) {
          setCafesList(res?.data || []);
          setIsLoading(false);
        } else {
          onTriggerSnackbar({
            message:
              "Unable to fetch café list, error: " + (res?.message || ""),
            severity: SnackbarSeverity.ERROR,
          });
        }
      })
      .catch((err) => {
        console.error("Fetch café error: " + err);
        onTriggerSnackbar({
          message:
            "Unable to fetch café list, please ensure that backend is running and inform development team is issue persists",
          severity: SnackbarSeverity.ERROR,
        });
      });
  };

  /**
   * Make an API call to obtain the list of cafes at the given location.
   * If location is empty string (no filter is applied), call fetchCafes() to
   * fetch the full list of cafes instead.
   */
  const fetchCafesByLocation = async (cafeId: string) => {
    if (cafeId) {
      setIsLoading(true);
      cafeServices
        .getCafesList(cafeId)
        .then((res) => {
          if (res?.status === 200) {
            setCafesList(res?.data);
            setIsLoading(false);
          } else {
            onTriggerSnackbar({
              message:
                "Unable to fetch café list, error: " + (res?.message || ""),
              severity: SnackbarSeverity.ERROR,
            });
          }
        })
        .catch((err) => {
          console.error("Fetch café error: " + err);
          onTriggerSnackbar({
            message:
              "Unable to fetch café list, please ensure that backend is running and inform development team is issue persists",
            severity: SnackbarSeverity.ERROR,
          });
        });
    } else {
      fetchCafes();
    }
  };

  /**
   * When the user clicks on the delete button within a table row in
   * the UI, call the API to delete the cafe from the database.
   * Refresh the page to reload the table after that.
   */
  const deleteCafe = async (cafe: Cafe) => {
    cafeServices
      .deleteCafe(cafe.cafeId)
      .then((res) => {
        if (res?.status === 200 && res?.data?.cafeId === cafe?.cafeId) {
          window.location.reload(); // Refresh the page to reload table.
        } else {
          onTriggerSnackbar({
            message: "Unable to delete café, error: " + (res?.message || ""),
            severity: SnackbarSeverity.ERROR,
          });
        }
      })
      .catch((err) => {
        console.error("Delete café error: " + err);
        onTriggerSnackbar({
          message:
            "Unable to delete café, please ensure that backend is running and inform development team is issue persists",
          severity: SnackbarSeverity.ERROR,
        });
      });
  };

  /**
   * When the user clicks on the edit button, navigate to the cafe
   * details page and pass cafe details through state.
   */
  const editCafe = async (cafe: Cafe) => {
    navigate("/cafe-details", { state: cafe });
  };

  /**
   * When the user clicks on the view employees button, navigate to the
   * employee details page with the target cafe selected as filter.
   */
  const viewEmployees = async (cafe: Cafe) => {
    navigate("/employees-listing", { state: cafe });
  };

  /**
   * When the user clicks on the add new button, navigate to the employee
   * details page, but do not pass any state.
   */
  const handleAddNew = async () => {
    navigate("/cafe-details");
  };

  /**
   * Handler for value change in location filter dropdown.
   * @param { SelectChangeEvent } event Dropdown change event emit
   */
  const handleLocationFilterChange = async (event: SelectChangeEvent) => {
    fetchCafesByLocation(event.target.value);
    setSelectedLocationFilter(event.target.value);
  };

  return (
    <div className="cafe-listing-page">
      <Typography
        variant="h5"
        align="left"
        marginBottom={5}
        sx={{ "text-decoration": "underline" }}
      >
        Café listing
      </Typography>
      <div className="cafe-listing-page__button-container">
        <Button
          size="small"
          variant="contained"
          sx={{ height: 40, margin: 1, padding: 2 }}
          onClick={handleAddNew}
        >
          + Add new café
        </Button>
        <FormControl sx={{ m: 1, minWidth: 120 }} size="small">
          <Select
            displayEmpty
            labelId="cafe-listing-page__location-filter"
            id="location-filter"
            value={selectedLocationFilter}
            onChange={handleLocationFilterChange}
            renderValue={(selected) => {
              if (selected.length === 0) {
                return <em>Filter by Location</em>; // Your placeholder text
              }
              return selected;
            }}
          >
            {locationFilterDropdowns.map((locationDropdown) => (
              <MenuItem
                value={locationDropdown.value}
                key={locationDropdown.value}
              >
                {locationDropdown.label}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </div>
      <div className="cafe-listing-page__table-container">
        <div style={containerStyle}>
          <div style={gridStyle}>
            <AgGridReact
              rowData={cafesList}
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

export default CafeListingPage;
