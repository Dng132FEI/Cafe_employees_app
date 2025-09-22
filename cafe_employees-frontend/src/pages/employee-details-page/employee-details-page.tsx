import React, { useEffect, useState } from "react";
import { Formik, Form, Field } from "formik";
import { AllCommunityModule, ModuleRegistry } from "ag-grid-community";
import { useLocation, useNavigate } from "react-router-dom";
import * as Yup from "yup";
import { Employee } from "../../models/employees.model";
import { Cafe } from "../../models/cafes.model";
import { SnackbarSeverity } from "../../models/snackbar.model";

import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import Grid from "@mui/material/Grid";

import * as employeeServices from "../../services/employee-services";
import * as cafeServices from "../../services/cafe-services";

import "./employee-details-page.scss";
import FormikRadioGroup from "../../components/formik-radio-group/formik-radio-group";
import FormikSelect from "../../components/formik-select/formik-select";
import FormikTextField from "../../components/formik-text-field/formik-text-field";

const NOT_SELECTED = "--NOT SELECTED--";

// AgGridReact: Register all Community features
ModuleRegistry.registerModules([AllCommunityModule]);

/**
 * Employee Details Page
 */
const EmployeeDetailsPage: React.FC<any> = ({ onTriggerSnackbar }) => {
  /** For routing */
  const location = useLocation();
  const navigate = useNavigate();

  /** Yup Validation schema for the form */
  const validationSchema = Yup.object({
    name: Yup.string()
      .min(6, "Name must be at least 6 characters")
      .max(10, "Name cannot exceed 10 characters")
      .required("Required"),
    email: Yup.string().email("Invalid email address").required("Required"),
    phoneNumber: Yup.string()
      .matches(
        /^(8|9)[0-9]{7}$/,
        "Phone number should be 8 digits starting with 8 or 9"
      )
      .required("Required"),
    gender: Yup.string().required("Required"),
    cafeId: Yup.string().required("Required"),
  });

  /** Radio button options for Gender field */
  const genderOptions = [
    {
      label: "Male",
      value: "M",
    },
    {
      label: "Female",
      value: "F",
    },
  ];

  /** AgGridReact's gridOptions for formatting  **/
  const [initialValues, setInitialValues] = useState<any>({
    name: "",
    email: "",
    phoneNumber: "",
    gender: "",
    cafeId: "",
  });

  /** Employee ID. If empty string, we are currently adding a new employee. */
  const [employeeId, setEmployeeId] = useState<string>("");

  /** Loading state toggle */
  const [isLoading, setIsLoading] = useState<boolean>(true);

  /** Dropdown containing all cafes in the database */
  const [cafeDropdowns, setCafeDropdowns] = useState<
    { label: string; value: string }[]
  >([]);

  /**
   * Fetch complete employees list on page load
   */
  useEffect(() => {
    /**
     * Populate form values based on employee data passed in router state.
     * If no state is passed, then the page is for createing a new employee.
     * If state contains employee data, then the page is for updating employee details.
     */
    const populateForm = async () => {
      const employeeDetails: Employee | null = location.state || null;
      if (employeeDetails) {
        setInitialValues({
          name: employeeDetails.name,
          email: employeeDetails.email,
          phoneNumber: employeeDetails.phoneNumber,
          gender: employeeDetails.gender,
          cafeId: employeeDetails.cafeId,
        });
        setEmployeeId(employeeDetails.employeeId || "");
      } else {
        setEmployeeId("");
      }
      setIsLoading(false);
    };
    populateForm();
    initCafeDropdown();
  }, [location]);

  /**
   * Make API call to update emloyee details if the current page is in "update employee details" mode.
   */
  const updateEmployeeDetails = async (employeeFormValues: any) => {
    employeeServices
      .updateEmployeeDetails(employeeId, employeeFormValues)
      .then((res) => {
        if (res?.status === 200) {
          onTriggerSnackbar({
            message: "Successfully updated employee details",
            severity: SnackbarSeverity.SUCCESS,
          });
        } else {
          onTriggerSnackbar({
            message:
              "Unable to update employee details, error: " + res?.message,
            severity: SnackbarSeverity.ERROR,
          });
        }
      })
      .catch((err) => {
        console.error("Update employee details error: " + err);
        onTriggerSnackbar({
          message:
            "Unable to update employee details, please ensure that backend is running and inform development team is issue persists",
          severity: SnackbarSeverity.ERROR,
        });
      });
  };

  /**
   * Make API call to add new employee if the current page is in "add new employee" mode.
   */
  const addNewEmployee = async (employeeFormValues: any) => {
    employeeServices
      .addNewEmployee(employeeFormValues)
      .then((res) => {
        if (res?.status === 200) {
          setEmployeeId(res?.data?.employeeId);
          onTriggerSnackbar({
            message:
              "Successfully added new employee with id " +
              res?.data?.employeeId,
            severity: SnackbarSeverity.SUCCESS,
          });
        } else {
          onTriggerSnackbar({
            message: "Unable to add new employee, error: " + res?.message,
            severity: SnackbarSeverity.ERROR,
          });
        }
      })
      .catch((err) => {
        console.error("Add new employee error: " + err);
        onTriggerSnackbar({
          message:
            "Unable to add new employee, please ensure that backend is running and inform development team is issue persists",
          severity: SnackbarSeverity.ERROR,
        });
      });
  };

  /**
   * Handler for form submission.
   */
  const handleSubmit = async (employeeFormValues: any) => {
    if (employeeId) {
      updateEmployeeDetails(employeeFormValues);
    } else {
      addNewEmployee(employeeFormValues);
    }
  };

  /**
   * Make API call to get list of all cafes and populate the assigned café dropdown.
   */
  const initCafeDropdown = async () => {
    cafeServices
      .getCafesList()
      .then((res) => {
        if (res?.status === 200) {
          let newCafeDropdowns = [];
          newCafeDropdowns.push({
            label: NOT_SELECTED,
            value: "",
          });
          res?.data?.forEach((cafeInstance: Cafe) => {
            const dropdownLabel = `${cafeInstance?.name} (${cafeInstance?.cafeId})`;
            newCafeDropdowns.push({
              label: dropdownLabel || "",
              value: cafeInstance?.cafeId || "",
            });
          });
          setCafeDropdowns(newCafeDropdowns);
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
   * Handler for cancel button (to route to employees listing page)
   */
  const handleCancel = async () => {
    navigate("/employee-listing");
  };

  return (
    <div className="cafe-details-page">
      {isLoading ? (
        <></>
      ) : (
        <Grid container justifyContent="center" spacing={1} component="div">
          <Grid size={{ xs: 10, sm: 8, md: 7 }} component="div">
            <Card sx={{ padding: 2 }}>
              {employeeId ? (
                <CardContent className="cafe-details-page__header">
                  <Typography variant="h5" align="left" marginBottom={1}>
                    Edit Employee details for employee ID: {employeeId}
                  </Typography>
                </CardContent>
              ) : (
                <CardContent className="cafe-details-page__header">
                  <Typography variant="h5" align="left" marginBottom={1}>
                    Add new employee
                  </Typography>
                </CardContent>
              )}
              <Formik
                initialValues={initialValues}
                validationSchema={validationSchema}
                onSubmit={handleSubmit}
                enableReinitialize={true} // Add this line
              >
                {({ dirty, isValid }) => {
                  return (
                    <Form>
                      <CardContent sx={{ marginBottom: 2 }}>
                        <Grid container spacing={4} justifyContent="center">
                          <Grid size={{ xs: 12, sm: 6, md: 6 }} component="div">
                            <Field
                              fullWidth
                              label="Name"
                              variant="outlined"
                              name="name"
                              component={FormikTextField}
                            />
                          </Grid>
                          <Grid size={{ xs: 12, sm: 6, md: 6 }} component="div">
                            <Field
                              fullWidth
                              label="Email"
                              variant="outlined"
                              name="email"
                              component={FormikTextField}
                            />
                          </Grid>
                          <Grid size={{ xs: 12, sm: 6, md: 6 }} component="div">
                            <Field
                              fullWidth
                              label="Phone Number"
                              variant="outlined"
                              name="phoneNumber"
                              component={FormikTextField}
                            />
                          </Grid>
                          <Grid size={{ xs: 12, sm: 6, md: 6 }} component="div">
                            <Field
                              fullWidth
                              variant="outlined"
                              label="Gender"
                              name="gender"
                              component={FormikRadioGroup}
                              options={genderOptions}
                            />
                          </Grid>
                          <Grid
                            size={{ xs: 12, sm: 12, md: 12 }}
                            component="div"
                          >
                            <Field
                              fullWidth
                              id="cafeId"
                              variant="outlined"
                              label="Assigned Café"
                              name="cafeId"
                              component={FormikSelect}
                              options={cafeDropdowns}
                            />
                          </Grid>
                        </Grid>
                      </CardContent>
                      <CardActions>
                        <Button
                          data-testid="submit-button"
                          variant="contained"
                          color="primary"
                          type="submit"
                          disabled={!dirty || !isValid}
                        >
                          Submit
                        </Button>
                        <Button
                          variant="outlined"
                          color="secondary"
                          onClick={handleCancel}
                          type="button"
                        >
                          Cancel
                        </Button>
                      </CardActions>
                    </Form>
                  );
                }}
              </Formik>
            </Card>
          </Grid>
        </Grid>
      )}
    </div>
  );
};

export default EmployeeDetailsPage;
