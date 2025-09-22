import React from "react";

import { ErrorMessage } from "formik";
import IconButton from "@mui/material/IconButton";
import Button from "@mui/material/Button";
import Icon from "@mui/material/Icon";
import Typography from "@mui/material/Typography";
import Grid from "@mui/material/Grid";
import Box from "@mui/material/Box";

import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import InsertDriveFileIcon from "@mui/icons-material/InsertDriveFile";
import DeleteIcon from "@mui/icons-material/Delete";

const LogoUploadComponent: React.FC<any> = ({
  values,
  onFileUpload,
  onFileDeletion,
}) => {
  return (
    <Box
      sx={{
        p: 2,
        border: "1px solid grey",
      }}
    >
      <Grid container spacing={2} justifyContent="left">
        <Grid
          size={{ xs: 12, sm: 12, md: 12 }}
          component="div"
          display="grid"
          justifyContent="start"
        >
          <Typography variant="subtitle1">Cafe logo</Typography>
        </Grid>
        <Grid size={{ xs: 12, sm: 12, md: 12 }} component="div">
          <Box
            sx={{
              p: 2,
              border: "1px solid grey",
            }}
          >
            {!values.logo ? (
              <>
                <Grid container justifyContent="center">
                  {/** Cloud Icon */}
                  <Grid size={{ xs: 12, sm: 12, md: 12 }} component="div">
                    <Icon color="primary" sx={{ fontSize: 50 }}>
                      <CloudUploadIcon sx={{ fontSize: 50 }}></CloudUploadIcon>
                    </Icon>
                  </Grid>

                  {/** Click to upload file text */}
                  <Grid size={{ xs: 12, sm: 12, md: 12 }} component="div">
                    <Typography
                      variant="subtitle1"
                      align="center"
                      marginBottom={1}
                    >
                      Click to upload file
                    </Typography>
                  </Grid>

                  {/** File upload button and logic */}
                  <Grid
                    size={{ xs: 12, sm: 12, md: 12 }}
                    component="div"
                    mb={1}
                  >
                    <div id="file-upload-button">
                      <input
                        data-testid="upload-input"
                        id="logo"
                        name="logo"
                        type="file"
                        onChange={onFileUpload}
                        style={{ display: "none" }} // Hide the default input
                      />
                      <label htmlFor="logo">
                        <Button variant="contained" component="span">
                          Upload Image
                        </Button>
                      </label>
                    </div>
                  </Grid>
                </Grid>
              </>
            ) : (
              <>
                <Grid container justifyContent="center">
                  {/** File information section */}
                  <Grid size={{ xs: 12, sm: 12, md: 12 }} component="div">
                    <Box
                      sx={{
                        display: "flex",
                        p: 2,
                        gap: 1,
                      }}
                    >
                      <Icon fontSize="medium">
                        <InsertDriveFileIcon fontSize="medium"></InsertDriveFileIcon>
                      </Icon>
                      <Typography
                        variant="subtitle1"
                        align="center"
                        marginBottom={1}
                      >
                        {values.logoFileName}
                      </Typography>
                      <IconButton
                        aria-label="edit"
                        sx={{
                          marginLeft: "auto",
                          padding: 0,
                        }}
                        onClick={onFileDeletion}
                      >
                        <DeleteIcon fontSize="medium"></DeleteIcon>
                      </IconButton>
                    </Box>
                  </Grid>

                  {/** "Café logo" text */}
                  <Grid
                    size={{ xs: 12, sm: 12, md: 12 }}
                    component="div"
                    display="grid"
                    justifyContent="start"
                    pl={2}
                  >
                    <Typography variant="subtitle1">Image preview:</Typography>
                  </Grid>

                  {/** "Café logo" image preview */}
                  <Grid
                    size={{ xs: 12, sm: 12, md: 12 }}
                    component="div"
                    display="grid"
                    justifyContent="start"
                    pl={2}
                  >
                    <div className="cafe_details-page__img-container">
                      <img
                        className="cafe_details-page__cafe-logo"
                        alt="Company logo"
                        src={values.logo}
                      ></img>
                    </div>
                  </Grid>

                  {/** "Form validation errors */}
                  <Grid
                    size={{ xs: 12, sm: 12, md: 12 }}
                    component="div"
                    display="error-message"
                    justifyContent="start"
                    pl={2}
                  >
                    <ErrorMessage
                      name="logo"
                      component="div"
                      className="error-message"
                    />
                  </Grid>
                </Grid>
              </>
            )}
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
};

export default LogoUploadComponent;
