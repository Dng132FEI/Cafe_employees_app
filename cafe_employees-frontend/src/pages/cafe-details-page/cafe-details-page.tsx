import React, { useEffect, useState } from "react";
import { Formik, Form, Field } from "formik";
import * as Yup from "yup";
import { AllCommunityModule, ModuleRegistry } from "ag-grid-community";
import { useLocation, useNavigate } from "react-router-dom";

import { Cafe, CafeRequest } from "../../models/cafes.model";
import { SnackbarSeverity } from "../../models/snackbar.model";

import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import Grid from "@mui/material/Grid";

import * as cafeServices from "../../services/cafe-services";

import "./cafe-details-page.scss";
import FormikTextField from "../../components/formik-text-field/formik-text-field";
import FormikTextareaFieldMultiline from "../../components/formik-text-field-multiline/formik-text-field-multiline";
import LogoUploadComponent from "../../components/logo-upload-component/logo-upload-component";

// AgGridReact: Register all Community features
ModuleRegistry.registerModules([AllCommunityModule]);

const MAX_FILE_SIZE_BYTES = 2 * 1024 * 1024; // 2 MB

/**
 * Cafe Details Page
 */
const CafeDetailsPage: React.FC<any> = ({ onTriggerSnackbar }) => {
  /** For routing */
  const location = useLocation();
  const navigate = useNavigate();

  const validationSchema = Yup.object({
    name: Yup.string()
      .min(6, "Name must be at least 6 characters")
      .max(10, "Name cannot exceed 10 characters")
      .required("Required"),
    location: Yup.string().required("Required"),
    description: Yup.string()
      .max(257, "Description cannot exceed 256 characters")
      .required("Required"),
    logo: Yup.mixed()
      .test("File Size", "File size should not exceed 2 MB", (value: any) => {
        if (!value) {
          return true;
        } else {
          const decodedData = atob(value.split(",")[1] || value);
          return decodedData.length <= MAX_FILE_SIZE_BYTES;
        }
      })
      .test(
        "File Type",
        "File should be of JPEG, PNG, GIF or SVG file type",
        (value: any) => {
          return (
            !value ||
            value.startsWith("data:image/jpeg;base64") ||
            value.startsWith("data:image/png;base64") ||
            value.startsWith("data:image/gif;base64") ||
            value.startsWith("data:image/svg+xml;base64")
          );
        }
      )
      .nullable(),
  });

  /** AgGridReact's gridOptions for formatting  **/
  const [initialValues, setInitialValues] = useState<any>({
    name: "",
    location: "",
    description: "",
    logo: "",
    logoFileName: "",
  });

  /** Cafe ID. If empty string, we are currently adding a new employee. */
  const [cafeId, setCafeId] = useState<string>("");

  /** Loading state toggle */
  const [isLoading, setIsLoading] = useState<boolean>(true);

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
      const cafeDetails: Cafe | null = location.state || null;
      if (cafeDetails) {
        setInitialValues({
          name: cafeDetails.name,
          location: cafeDetails.location,
          description: cafeDetails.description,
          logo: cafeDetails.logo,
          logoFileName: cafeDetails.logoFileName,
        });
        setCafeId(cafeDetails.cafeId || "");
      } else {
        setCafeId("");
      }
      setIsLoading(false);
    };

    populateForm();
  }, [location]);

  /**
   * Make API call to update emloyee details if the current page is in "update café details" mode.
   */
  const updateCafeDetails = async (cafeFormValues: CafeRequest) => {
    cafeServices
      .updateCafeDetails(cafeId, cafeFormValues)
      .then((res: any) => {
        if (res?.status === 200) {
          onTriggerSnackbar({
            message: "Successfully updated cafe details",
            severity: SnackbarSeverity.SUCCESS,
          });
        } else {
          onTriggerSnackbar({
            message: "Unable to update café details, error: " + res?.message,
            severity: SnackbarSeverity.ERROR,
          });
        }
      })
      .catch((err) => {
        console.error("Update café details error: " + err);
        onTriggerSnackbar({
          message:
            "Unable to update café details, please ensure that backend is running and inform development team is issue persists",
          severity: SnackbarSeverity.ERROR,
        });
      });
  };

  /**
   * Make API call to add new employee if the current page is in "add new employee" mode.
   */
  const addNewCafe = async (cafeFormValues: CafeRequest) => {
    cafeServices
      .addNewCafe(cafeFormValues)
      .then((res) => {
        if (res?.status === 200) {
          setCafeId(res?.data?.cafeId);
          onTriggerSnackbar({
            message: "Successfully added new cafe with id " + res?.data?.cafeId,
            severity: SnackbarSeverity.SUCCESS,
          });
        } else {
          onTriggerSnackbar({
            message: "Unable to add new café, error: " + res?.message,
            severity: SnackbarSeverity.ERROR,
          });
        }
      })
      .catch((err) => {
        console.error("Add new café error: " + err);
        onTriggerSnackbar({
          message:
            "Unable to add new café, please ensure that backend is running and inform development team is issue persists",
          severity: SnackbarSeverity.ERROR,
        });
      });
  };

  /**
   * Helper function to convert File type object to base64 string.
   *
   * @param { File | undefined } file Input File type.
   * @returns { Promise } Promise emitting converted base64 string.
   */
  const convertToBase64 = (file: File | undefined) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();

      reader.onload = () => {
        const base64String = reader.result;
        resolve(base64String);
      };

      reader.onerror = (error) => {
        reject(error);
      };

      if (file) {
        reader.readAsDataURL(file);
      }
    });
  };

  /**
   * Handler for form submission.
   */
  const handleSubmit = async (employeeFormValues: CafeRequest) => {
    if (cafeId) {
      updateCafeDetails(employeeFormValues);
    } else {
      addNewCafe(employeeFormValues);
    }
  };

  /**
   * Handler for cancel button (to route to employees listing page)
   */
  const handleCancel = async () => {
    console.log("Clicked!!!");
    navigate("/cafes-listing");
  };

  return (
    <div className="cafe-details-page">
      {isLoading ? (
        <></>
      ) : (
        <Grid container justifyContent="center" spacing={1} component="div">
          <Grid size={{ xs: 10, sm: 8, md: 7 }} component="div">
            <Card sx={{ padding: 2 }}>
              {cafeId ? (
                <CardContent className="cafe-details-page__header">
                  <Typography variant="h5" align="left" marginBottom={1}>
                    Edit Café details for café ID: {cafeId}
                  </Typography>
                </CardContent>
              ) : (
                <CardContent className="cafe-details-page__header">
                  <Typography variant="h5" align="left" marginBottom={1}>
                    Add new café
                  </Typography>
                </CardContent>
              )}
              <Formik
                initialValues={initialValues}
                validationSchema={validationSchema}
                onSubmit={handleSubmit}
                enableReinitialize={true} // Add this line
              >
                {({
                  dirty,
                  isValid,
                  values,
                  errors,
                  setFieldValue,
                  setFieldTouched,
                }) => {
                  /**
                   * Handler for file upload.
                   */
                  const handleFileUpload = (
                    event: React.ChangeEvent<HTMLInputElement>
                  ) => {
                    setFieldValue(
                      "logoFileName",
                      event?.currentTarget?.files?.[0]?.name
                    );

                    convertToBase64(event?.currentTarget?.files?.[0]).then(
                      (base64String) => {
                        setFieldValue("logo", base64String);
                      }
                    );
                    setFieldTouched("logo", true);
                  };

                  /**
                   * Handler for file upload.
                   */
                  const handleFileDeletion = () => {
                    setFieldValue("logo", null);
                    setFieldValue("logoFileName", null);
                  };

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
                              label="Location"
                              variant="outlined"
                              name="location"
                              component={FormikTextField}
                            />
                          </Grid>
                          <Grid
                            size={{ xs: 12, sm: 12, md: 12 }}
                            component="div"
                          >
                            <Field
                              fullWidth
                              label="Description"
                              variant="outlined"
                              name="description"
                              component={FormikTextareaFieldMultiline}
                            />
                          </Grid>
                          <Grid
                            size={{ xs: 12, sm: 12, md: 12 }}
                            component="div"
                          >
                            <LogoUploadComponent
                              values={values}
                              onFileUpload={handleFileUpload}
                              onFileDeletion={handleFileDeletion}
                            ></LogoUploadComponent>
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
                          data-testid="cancel-button"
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

export default CafeDetailsPage;
