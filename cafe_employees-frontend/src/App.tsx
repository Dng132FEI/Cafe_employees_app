import React, { useState } from "react";
import { styled, useTheme, Theme, CSSObject } from "@mui/material/styles";
import { Route, Routes, Link, BrowserRouter, Navigate } from "react-router-dom";
import MuiDrawer from "@mui/material/Drawer";
import Box from "@mui/material/Box";
import Alert from "@mui/material/Alert";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import IconButton from "@mui/material/IconButton";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import KeyboardDoubleArrowLeftIcon from "@mui/icons-material/KeyboardDoubleArrowLeft";
import KeyboardDoubleArrowRightIcon from "@mui/icons-material/KeyboardDoubleArrowRight";
import Snackbar from "@mui/material/Snackbar";
import PersonIcon from "@mui/icons-material/Person";
import CoffeeIcon from "@mui/icons-material/Coffee";
import CafeListingPage from "./pages/cafe-listing-page/cafe-listing-page";
import CafeDetailsPage from "./pages/cafe-details-page/cafe-details-page";
import EmployeeListingPage from "./pages/employee-listing-page/employee-listing-page";
import EmployeeDetailsPage from "./pages/employee-details-page/employee-details-page";

import "./App.scss";
import { Divider } from "@mui/material";

function App() {
  const [drawerOpen, setDrawerOpen] = useState(true); // Open by default
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState("");
  const [snackbarSeverity, setSnackbarSeverity] = useState<"success" | "error">(
    "success"
  );

  const theme = useTheme();
  const drawerWidth = 200;

  /**
   * Opened drawer Mixin
   * @param theme Input theme
   * @returns Opened mixin
   */
  const openedMixin = (theme: Theme): CSSObject => ({
    width: drawerWidth,
    transition: theme.transitions.create("width", {
      easing: theme.transitions.easing.sharp,
      duration: theme.transitions.duration.enteringScreen,
    }),
    overflowX: "hidden",
  });

  /**
   * Closed drawer Mixin
   * @param theme Input theme
   * @returns Closed mixin
   */
  const closedMixin = (theme: Theme): CSSObject => ({
    transition: theme.transitions.create("width", {
      easing: theme.transitions.easing.sharp,
      duration: theme.transitions.duration.leavingScreen,
    }),
    overflowX: "hidden",
    width: "64px",
  });

  /**
   * Handler for drawer open event.
   */
  const handleDrawerOpen = () => {
    setDrawerOpen(true);
  };

  /**
   * Handler for drawer close event
   */
  const handleDrawerClose = () => {
    setDrawerOpen(false);
  };

  /**
   * Handle snackbar close event
   */
  const handleClose = () => {
    setSnackbarOpen(false);
  };

  /**
   * Drawer header definition.
   */
  const DrawerHeader = styled("div")(({ theme }) => ({
    display: "flex",
    alignItems: "center",
    justifyContent: "flex-end",
    padding: theme.spacing(0, 1),
    // necessary for content to be below app bar
    ...theme.mixins.toolbar,
  }));

  /**
   * Style MUI Drawer
   */
  const Drawer = styled(MuiDrawer, {
    shouldForwardProp: (prop) => prop !== "open",
  })(({ theme }) => ({
    width: drawerWidth,
    flexShrink: 0,
    whiteSpace: "nowrap",
    boxSizing: "border-box",
    variants: [
      {
        props: ({ open }) => open,
        style: {
          ...openedMixin(theme),
          "& .MuiDrawer-paper": openedMixin(theme),
        },
      },
      {
        props: ({ open }) => !open,
        style: {
          ...closedMixin(theme),
          "& .MuiDrawer-paper": closedMixin(theme),
        },
      },
    ],
  }));

  /**
   * Trigger snackbar display.
   * @param snackbarDetails Object containing message (string) and severity ("success"|"error") to display the snackbar.
   */
  const handleTriggerSnackbar = (snackbarDetails: {
    message: string;
    severity: "success" | "error";
  }) => {
    setSnackbarMessage(snackbarDetails?.message || "");
    setSnackbarSeverity(snackbarDetails?.severity || "success");
    setSnackbarOpen(true);
  };

  /**
   * Drawer list definition
   */
  const DrawerList = (
    <Box
      sx={{ width: 200, backgroundColor: "inherit", color: "white" }}
      role="presentation"
    >
      <List>
        <Link
          to="/cafes-listing"
          style={{ textDecoration: "none", color: "inherit" }}
        >
          <ListItem key={"Cafes"} color="white" disablePadding>
            <ListItemButton>
              <ListItemIcon>
                <CoffeeIcon sx={{ color: "white" }} />
              </ListItemIcon>
              <ListItemText color="white" primary={"Cafes"} />
            </ListItemButton>
          </ListItem>
        </Link>
        <Link
          to="/employees-listing"
          style={{ textDecoration: "none", color: "inherit" }}
          color="white"
        >
          <ListItem key={"Employees"} disablePadding>
            <ListItemButton>
              <ListItemIcon>
                <PersonIcon sx={{ color: "white" }} />
              </ListItemIcon>
              <ListItemText color="white" primary={"Employees"} />
            </ListItemButton>
          </ListItem>
        </Link>
      </List>
    </Box>
  );

  return (
    <BrowserRouter>
      <div className="cafe-employees-app">
        <Drawer
          slotProps={{
            paper: {
              sx: {
                backgroundColor: "black",
              },
            },
          }}
          open={drawerOpen}
          variant="permanent"
        >
          <DrawerHeader>
            <List sx={{ justifySelf: "flex-start" }}>
              <ListItem key={"Cafes"} color="white" disablePadding>
                {drawerOpen ? (
                  <>
                    <IconButton
                      sx={{
                        "&:hover": {
                          backgroundColor: "rgba(255, 255, 255, 0.2)", // Example: light white on hover
                        },
                      }}
                      onClick={handleDrawerClose}
                    >
                      <KeyboardDoubleArrowLeftIcon sx={{ color: "white" }} />
                    </IconButton>
                  </>
                ) : (
                  <IconButton
                    sx={{
                      "&:hover": {
                        backgroundColor: "rgba(255, 255, 255, 0.2)", // Example: light white on hover
                      },
                    }}
                    onClick={handleDrawerOpen}
                  >
                    <KeyboardDoubleArrowRightIcon sx={{ color: "white" }} />
                  </IconButton>
                )}
              </ListItem>
            </List>
          </DrawerHeader>
          <Divider sx={{ borderColor: "#D3D3D3" }} />
          {DrawerList}
        </Drawer>
        <div
          className={
            drawerOpen
              ? "cafe-employees-app__page-area--drawer-open"
              : "cafe-employees-app__page-area--drawer-closed"
          }
        >
          <Routes>
            <Route
              path="/cafes-listing"
              element={
                <CafeListingPage onTriggerSnackbar={handleTriggerSnackbar} />
              }
            />
            <Route
              path="/cafe-details"
              element={
                <CafeDetailsPage onTriggerSnackbar={handleTriggerSnackbar} />
              }
            />
            <Route
              path="/employees-listing"
              element={
                <EmployeeListingPage
                  onTriggerSnackbar={handleTriggerSnackbar}
                />
              }
            />
            <Route
              path="/employee-details"
              element={
                <EmployeeDetailsPage
                  onTriggerSnackbar={handleTriggerSnackbar}
                />
              }
            />

            {/* Redirect unmatched routes to /employees-listing */}
            <Route
              path="*"
              element={<Navigate to="/cafes-listing" replace />}
            />
          </Routes>
        </div>
      </div>
      <Snackbar
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
        open={snackbarOpen}
        onClose={handleClose}
        autoHideDuration={5000}
        message={snackbarMessage}
        key="bottomcenter"
      >
        <Alert
          onClose={handleClose}
          severity={snackbarSeverity}
          variant="filled"
          sx={{ width: "100%" }}
        >
          {snackbarMessage}
        </Alert>
      </Snackbar>
    </BrowserRouter>
  );
}

export default App;
