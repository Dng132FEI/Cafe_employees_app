import "@testing-library/jest-dom";
import {
  render,
  fireEvent,
  screen,
  waitFor,
  act,
} from "@testing-library/react";
import CafeDetailsPage from "./cafe-details-page";
import { MemoryRouter } from "react-router-dom";
import { Cafe } from "../../models/cafes.model";
import { SnackbarSeverity } from "../../models/snackbar.model";
import * as cafeServices from "../../services/cafe-services";
import { vi } from "vitest";
import userEvent from "@testing-library/user-event";

const MAX_FILE_SIZE_BYTES = 2 * 1024 * 1024; // 2 MB

describe("cafe-details-page", () => {
  describe("basic rendering", () => {
    it("can render correctly (if there is no cafe details state passed) ", async () => {
      render(
        <MemoryRouter initialEntries={["/cafe-details"]}>
          <CafeDetailsPage />
        </MemoryRouter>
      );
      expect(screen.getByText("Add new café")).toBeInTheDocument(); // Header
      expect(screen.getByLabelText("Location")).toBeInTheDocument(); // One of the form fields
    });

    it("can render correctly (if there are cafe details state passed) ", async () => {
      const selectedCafe: Cafe = {
        cafeId: "c03cbf55-1499-46ba-9ba1-c603f030fb6e",
        name: "TripleShot",
        description: "Multi-fold caffeine treat on your way",
        location: "City Hall",
        logoFileName: "Tripleshot.png",
        logo: "xxx",
      };
      render(
        <MemoryRouter
          initialEntries={[{ pathname: "/cafe-details", state: selectedCafe }]}
        >
          <CafeDetailsPage />
        </MemoryRouter>
      );
      expect(
        screen.getByText(
          "Edit Café details for café ID: c03cbf55-1499-46ba-9ba1-c603f030fb6e"
        )
      ).toBeInTheDocument(); // Header
      expect(screen.getByLabelText("Location")).toBeInTheDocument(); // One of the form fields

      // Check that form values can load

      // Name
      const nameInput = screen.getByLabelText(/Name/i);
      expect((nameInput as HTMLInputElement).value).toBe("TripleShot");

      // Description
      const descriptionInput = screen.getByLabelText(/Description/i);
      expect((descriptionInput as HTMLInputElement).value).toBe(
        "Multi-fold caffeine treat on your way"
      );

      // Location
      const locationInput = screen.getByLabelText(/Location/i);
      expect((locationInput as HTMLInputElement).value).toBe("City Hall");
    });
  });

  describe("form validation", () => {
    it("validates that name field is required", async () => {
      render(
        <MemoryRouter initialEntries={[{ pathname: "/cafe-details" }]}>
          <CafeDetailsPage />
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
        <MemoryRouter initialEntries={[{ pathname: "/cafe-details" }]}>
          <CafeDetailsPage />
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
        <MemoryRouter initialEntries={[{ pathname: "/cafe-details" }]}>
          <CafeDetailsPage />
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

    it("validates that location field is required", async () => {
      render(
        <MemoryRouter initialEntries={[{ pathname: "/cafe-details" }]}>
          <CafeDetailsPage />
        </MemoryRouter>
      );
      const locationInput = screen.getByLabelText(/Location/i);

      fireEvent.blur(locationInput);

      await waitFor(() => {
        expect(screen.getByText("Required")).toBeInTheDocument();
      });
    });

    it("validates that description field is required", async () => {
      render(
        <MemoryRouter initialEntries={[{ pathname: "/cafe-details" }]}>
          <CafeDetailsPage />
        </MemoryRouter>
      );
      const descriptionInput = screen.getByLabelText(/Description/i);

      fireEvent.blur(descriptionInput);

      await waitFor(() => {
        expect(screen.getByText("Required")).toBeInTheDocument();
      });
    });

    it("validates that description field <= 256 characters ", async () => {
      render(
        <MemoryRouter initialEntries={[{ pathname: "/cafe-details" }]}>
          <CafeDetailsPage />
        </MemoryRouter>
      );

      const descriptionInput = screen.getByLabelText(/Description/i);
      fireEvent.change(descriptionInput, {
        target: {
          value:
            "reallylongtextreallylongtextreallylongtextreallylongtextreallylongtextreallylongtextreallylongtextreallylongtextreallylongtextreallylongtextreallylongtextreallylongtextreallylongtextreallylongtextreallylongtextreallylongtextreallylongtextreallylongtextreallylongtextreallylongtextreallylongtextreallylongtextreallylongtextreallylongtextreallylongtextreallylongtextreallylongtextreallylongtext",
        },
      });
      fireEvent.blur(descriptionInput);

      await waitFor(() => {
        expect(
          screen.getByText("Description cannot exceed 256 characters")
        ).toBeInTheDocument();
      });
    });

    it("validates that the size of the logo does not exceed 2 MB ", async () => {
      render(
        <MemoryRouter initialEntries={[{ pathname: "/cafe-details" }]}>
          <CafeDetailsPage />
        </MemoryRouter>
      );

      const fileUploadButton = screen.getByTestId("upload-input");
      const blob = new Blob(
        [new Array(MAX_FILE_SIZE_BYTES + 1).fill("A").join("")],
        { type: "image/png" }
      );
      const file = new File([blob], "hicaffe.png", { type: "image/png" });
      await act(async () => {
        userEvent.upload(fileUploadButton, file);
      });

      await waitFor(() => {
        expect(
          screen.getByText("File size should not exceed 2 MB")
        ).toBeInTheDocument();
      });
    });

    it("validates that the file type of the logo is jpeg, png, gif, or svg", async () => {
      render(
        <MemoryRouter initialEntries={[{ pathname: "/cafe-details" }]}>
          <CafeDetailsPage />
        </MemoryRouter>
      );

      const fileUploadButton = screen.getByTestId("upload-input");
      const blob = new Blob(["xxx"], { type: "text/plain" });
      const file = new File([blob], "hicaffe.png", { type: "text/plain" });
      await act(async () => {
        userEvent.upload(fileUploadButton, file);
      });

      await waitFor(() => {
        expect(
          screen.getByText("File should be of JPEG, PNG, GIF or SVG file type")
        ).toBeInTheDocument();
      });
    });
  });

  describe("submit functionality - update mode", () => {
    let updateCafeDetailsSpy: any;
    const mockOnTriggerSnackbar = vi.fn();

    beforeEach(async () => {
      updateCafeDetailsSpy = vi.spyOn(cafeServices, "updateCafeDetails");
    });

    it("should call cafeServices.updateCafeDetails if current form is in update mode", async () => {
      updateCafeDetailsSpy.mockResolvedValueOnce({ status: 200 });

      const selectedCafe: Cafe = {
        cafeId: "c03cbf55-1499-46ba-9ba1-c603f030fb6e",
        name: "TripleShot",
        description: "Multi-fold caffeine treat on your way",
        location: "City Hall",
        logoFileName: "Tripleshot.png",
        logo: "data:image/png;base64,eHh4",
      };

      render(
        <MemoryRouter
          initialEntries={[{ pathname: "/cafe-details", state: selectedCafe }]}
        >
          <CafeDetailsPage onTriggerSnackbar={mockOnTriggerSnackbar} />
        </MemoryRouter>
      );

      const nameInput = screen.getByLabelText(/Name/i);
      fireEvent.change(nameInput, { target: { value: "OctShots" } });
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

      expect(updateCafeDetailsSpy).toHaveBeenCalledWith(
        "c03cbf55-1499-46ba-9ba1-c603f030fb6e",
        {
          name: "OctShots",
          description: "Multi-fold caffeine treat on your way",
          location: "City Hall",
          logoFileName: "Tripleshot.png",
          logo: "data:image/png;base64,eHh4",
        }
      );
      expect(mockOnTriggerSnackbar).toHaveBeenCalledWith({
        message: "Successfully updated cafe details",
        severity: SnackbarSeverity.SUCCESS,
      });
    });

    it("should handle error case whereby return status is not 200 by displaying error snackbar", async () => {
      updateCafeDetailsSpy.mockResolvedValueOnce({
        status: 404,
        message: "serious error",
      });

      const selectedCafe: Cafe = {
        cafeId: "c03cbf55-1499-46ba-9ba1-c603f030fb6e",
        name: "TripleShot",
        description: "Multi-fold caffeine treat on your way",
        location: "City Hall",
        logoFileName: "Tripleshot.png",
        logo: "data:image/png;base64,eHh4",
      };

      render(
        <MemoryRouter
          initialEntries={[{ pathname: "/cafe-details", state: selectedCafe }]}
        >
          <CafeDetailsPage onTriggerSnackbar={mockOnTriggerSnackbar} />
        </MemoryRouter>
      );

      const nameInput = screen.getByLabelText(/Name/i);
      fireEvent.change(nameInput, { target: { value: "OctShots" } });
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

      expect(updateCafeDetailsSpy).toHaveBeenCalled(); // Parameters doesn't matter here
      expect(mockOnTriggerSnackbar).toHaveBeenCalledWith({
        message: "Unable to update café details, error: serious error",
        severity: SnackbarSeverity.ERROR,
      });
    });

    it("should handle error case whereby API call throws an error by displaying error snackbar", async () => {
      updateCafeDetailsSpy.mockImplementationOnce(() =>
        Promise.reject(new Error("Something went wrong"))
      );

      const selectedCafe: Cafe = {
        cafeId: "c03cbf55-1499-46ba-9ba1-c603f030fb6e",
        name: "TripleShot",
        description: "Multi-fold caffeine treat on your way",
        location: "City Hall",
        logoFileName: "Tripleshot.png",
        logo: "data:image/png;base64,eHh4",
      };

      render(
        <MemoryRouter
          initialEntries={[{ pathname: "/cafe-details", state: selectedCafe }]}
        >
          <CafeDetailsPage onTriggerSnackbar={mockOnTriggerSnackbar} />
        </MemoryRouter>
      );

      const nameInput = screen.getByLabelText(/Name/i);
      fireEvent.change(nameInput, { target: { value: "OctShots" } });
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

      expect(updateCafeDetailsSpy).toHaveBeenCalled(); // Parameters doesn't matter here
      expect(mockOnTriggerSnackbar).toHaveBeenCalledWith({
        message:
          "Unable to update café details, please ensure that backend is running and inform development team is issue persists",
        severity: SnackbarSeverity.ERROR,
      });
    });
  });

  describe("submit functionality - new mode", () => {
    let addNewCafeSpy: any;

    beforeEach(async () => {
      addNewCafeSpy = vi.spyOn(cafeServices, "addNewCafe");
    });

    it("should call cafeServices.addNewCafe if current form is in new mode", async () => {
      addNewCafeSpy.mockResolvedValue({
        status: 200,
        data: { cafeId: "b0d209aa-7c30-4174-8a5e-48123958b03e" },
      });
      const mockOnTriggerSnackbar = vi.fn();

      render(
        <MemoryRouter
          initialEntries={[{ pathname: "/cafe-details" }]} // No state, thus new mode
        >
          <CafeDetailsPage onTriggerSnackbar={mockOnTriggerSnackbar} />
        </MemoryRouter>
      );

      // Mock some inputs
      const nameInput = screen.getByLabelText(/Name/i);
      fireEvent.change(nameInput, { target: { value: "HiCaffe" } });
      fireEvent.blur(nameInput);

      const descriptionInput = screen.getByLabelText(/Description/i);
      fireEvent.change(descriptionInput, { target: { value: "Hello there!" } });
      fireEvent.blur(descriptionInput);

      const locationInput = screen.getByLabelText(/Location/i);
      fireEvent.change(locationInput, { target: { value: "Jalan Kayu" } });
      fireEvent.blur(locationInput);

      const fileUploadButton = screen.getByTestId("upload-input");
      const blob = new Blob(["xxx"], { type: "image/png" });
      const file = new File([blob], "hicaffe.png", { type: "image/png" });
      await act(async () => {
        userEvent.upload(fileUploadButton, file);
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

      expect(addNewCafeSpy).toHaveBeenCalledWith({
        name: "HiCaffe",
        description: "Hello there!",
        location: "Jalan Kayu",
        logoFileName: "hicaffe.png",
        logo: "data:image/png;base64,eHh4",
      });
      expect(mockOnTriggerSnackbar).toHaveBeenCalledWith({
        message:
          "Successfully added new cafe with id b0d209aa-7c30-4174-8a5e-48123958b03e",
        severity: SnackbarSeverity.SUCCESS,
      });
    });

    it("should handle error case whereby return status is not 200 by displaying error snackbar", async () => {
      addNewCafeSpy.mockResolvedValue({
        status: 404,
        message: "serious error",
      });
      const mockOnTriggerSnackbar = vi.fn();

      render(
        <MemoryRouter
          initialEntries={[{ pathname: "/cafe-details" }]} // No state, thus new mode
        >
          <CafeDetailsPage onTriggerSnackbar={mockOnTriggerSnackbar} />
        </MemoryRouter>
      );

      // Mock some inputs
      const nameInput = screen.getByLabelText(/Name/i);
      fireEvent.change(nameInput, { target: { value: "HiCaffe" } });
      fireEvent.blur(nameInput);

      const descriptionInput = screen.getByLabelText(/Description/i);
      fireEvent.change(descriptionInput, { target: { value: "Hello there!" } });
      fireEvent.blur(descriptionInput);

      const locationInput = screen.getByLabelText(/Location/i);
      fireEvent.change(locationInput, { target: { value: "Jalan Kayu" } });
      fireEvent.blur(locationInput);

      const fileUploadButton = screen.getByTestId("upload-input");
      const blob = new Blob(["xxx"], { type: "image/png" });
      const file = new File([blob], "hicaffe.png", { type: "image/png" });
      await act(async () => {
        userEvent.upload(fileUploadButton, file);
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

      expect(addNewCafeSpy).toHaveBeenCalledWith({
        name: "HiCaffe",
        description: "Hello there!",
        location: "Jalan Kayu",
        logoFileName: "hicaffe.png",
        logo: "data:image/png;base64,eHh4",
      });
      expect(mockOnTriggerSnackbar).toHaveBeenCalledWith({
        message: "Unable to add new café, error: serious error",
        severity: SnackbarSeverity.ERROR,
      });
    });

    it("should handle error case whereby API call throws an error by displaying error snackbar", async () => {
      addNewCafeSpy.mockImplementationOnce(() =>
        Promise.reject(new Error("Something went wrong"))
      );
      const mockOnTriggerSnackbar = vi.fn();

      render(
        <MemoryRouter
          initialEntries={[{ pathname: "/cafe-details" }]} // No state, thus new mode
        >
          <CafeDetailsPage onTriggerSnackbar={mockOnTriggerSnackbar} />
        </MemoryRouter>
      );

      // Mock some inputs
      const nameInput = screen.getByLabelText(/Name/i);
      fireEvent.change(nameInput, { target: { value: "HiCaffe" } });
      fireEvent.blur(nameInput);

      const descriptionInput = screen.getByLabelText(/Description/i);
      fireEvent.change(descriptionInput, { target: { value: "Hello there!" } });
      fireEvent.blur(descriptionInput);

      const locationInput = screen.getByLabelText(/Location/i);
      fireEvent.change(locationInput, { target: { value: "Jalan Kayu" } });
      fireEvent.blur(locationInput);

      const fileUploadButton = screen.getByTestId("upload-input");
      const blob = new Blob(["xxx"], { type: "image/png" });
      const file = new File([blob], "hicaffe.png", { type: "image/png" });
      await act(async () => {
        userEvent.upload(fileUploadButton, file);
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

      expect(addNewCafeSpy).toHaveBeenCalledWith({
        name: "HiCaffe",
        description: "Hello there!",
        location: "Jalan Kayu",
        logoFileName: "hicaffe.png",
        logo: "data:image/png;base64,eHh4",
      });
      expect(mockOnTriggerSnackbar).toHaveBeenCalledWith({
        message:
          "Unable to add new café, please ensure that backend is running and inform development team is issue persists",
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
            pathname: "/cafe-details",
          }),
          MemoryRouter: ({ children }: any) => <div>{children}</div>, // Mock MemoryRouter
        };
      });
    });

    it("should navigate to the cafe listing page on cancel button click", async () => {
      render(
        <MemoryRouter initialEntries={["/cafe-details"]}>
          <CafeDetailsPage />
        </MemoryRouter>
      );

      const cancelButton = screen.getByTestId("cancel-button");
      fireEvent.click(cancelButton);
      await waitFor(() => {
        expect(navigate).toHaveBeenCalledWith("/cafes-listing");
      });
    });
  });
});
