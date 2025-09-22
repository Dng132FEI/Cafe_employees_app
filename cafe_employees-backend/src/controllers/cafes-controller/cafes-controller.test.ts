import { mockRequest, mockResponse } from "mock-req-res";
import * as cafesRepo from "../../repositories/cafes-repository";
import { addNewCafe, deleteCafe, getCafes, updateCafeDetails } from "./cafes-controller";

const cafesData = [
  {
    id: "6a595149-1f79-4596-8492-121805078d87",
    name: "Buckstar",
    description: "Come here for some gold-star roast",
    logo_file_name: "Buckstar.png",
    location: "Bukit Panjang",
    logo: "data:image/png;base64,xxxyyy"
  },
  {
    id: "c03cbf55-1499-46ba-9ba1-c603f030fb6e",
    name: "TripleShot",
    description: "Multifold carreine treat on your way",
    logo_file_name: "TripleShot.png",
    location: "Bukit Panjang",
    logo: "data:image/png;base64,xxxyyy"
  }
];

jest.mock('../../repositories/cafes-repository', () => ({
  getAllCafes: jest.fn(() => cafesData),
  getCafesByLocation: jest.fn(() => cafesData),
  addNewCafe: jest.fn(() => cafesData[0]),
  updateCafeDetails: jest.fn(() => cafesData[0]),
  deleteCafe: jest.fn(() => cafesData[0]),
}));

describe("cafes-controller", () => {
  it("should be able to get full list of cafes, GET /cafes", async () => {
    const req = mockRequest({});
    const response: any = mockResponse();

    // Manually mock status and send
    const statusSpy = jest.fn().mockReturnValue(response);
    const jsonSpy = jest.fn();

    response.status = statusSpy;
    response.json = jsonSpy;

    await getCafes(req, response, jest.fn());
    expect(cafesRepo.getAllCafes).toHaveBeenCalled();

    expect(statusSpy).toHaveBeenCalledWith(200);
    expect(jsonSpy).toHaveBeenCalledWith({
      status: 200,
      message: "SUCCESS",
      data: cafesData.map(cafe => {
        return {
          cafeId: cafe.id,
          name: cafe.name,
          description: cafe.description,
          location: cafe.location,
          logoFileName: cafe.logo_file_name,
          logo: cafe.logo,
        }
      })
    });
  });

  it("should be able to get list of cafes given location query parameter, GET /cafes?location=<location>", async () => {
    const req = mockRequest({ query: { location: "Bukit Panjang" } });
    const response: any = mockResponse();
    // Manually mock status and send methods
    const statusSpy = jest.fn().mockReturnValue(response);
    const jsonSpy = jest.fn();

    response.status = statusSpy;
    response.json = jsonSpy;

    await getCafes(req, response, jest.fn());
    expect(cafesRepo.getCafesByLocation).toHaveBeenCalledWith("Bukit Panjang");
    expect(statusSpy).toHaveBeenCalledWith(200);
    expect(jsonSpy).toHaveBeenCalledWith({
      status: 200,
      message: "SUCCESS",
      data: cafesData.map(cafe => {
        return {
          cafeId: cafe.id,
          name: cafe.name,
          description: cafe.description,
          location: cafe.location,
          logoFileName: cafe.logo_file_name,
          logo: cafe.logo,
        }
      })
    });
  });

  it("should be able to add a new cafe instance, POST /cafe", async () => {
    const req = mockRequest({
      body: {
        name: cafesData[0].name,
        description: cafesData[0].description,
        location: cafesData[0].location,
        logoFileName: cafesData[0].logo_file_name,
        logo: cafesData[0].logo,
      }
    });
    const response: any = mockResponse();
    // Manually mock status and send methods
    const statusSpy = jest.fn().mockReturnValue(response);
    const jsonSpy = jest.fn();

    response.status = statusSpy;
    response.json = jsonSpy;

    await addNewCafe(req, response, jest.fn());
    expect(cafesRepo.addNewCafe).toHaveBeenCalledWith(
      cafesData[0].name,
      cafesData[0].description,
      cafesData[0].location,
      cafesData[0].logo_file_name,
      cafesData[0].logo
    );
    expect(statusSpy).toHaveBeenCalledWith(200);
    expect(jsonSpy).toHaveBeenCalledWith({
      status: 200,
      message: "SUCCESS",
      data: {
        cafeId: cafesData[0].id,
        name: cafesData[0].name,
        description: cafesData[0].description,
        location: cafesData[0].location,
        logoFileName: cafesData[0].logo_file_name,
        logo: cafesData[0].logo,
      }
    });
  });

  it("should be able to update cafe details, PUT /cafe/:cafeId", async () => {
    const req = mockRequest({
      body: {
        name: cafesData[0].name,
        description: cafesData[0].description,
        location: cafesData[0].location,
        logoFileName: cafesData[0].logo_file_name,
        logo: cafesData[0].logo,
      },
      params: {
        cafeId: cafesData[0].id
      }
    });
    const response: any = mockResponse();
    // Manually mock status and send methods
    const statusSpy = jest.fn().mockReturnValue(response);
    const jsonSpy = jest.fn();

    response.status = statusSpy;
    response.json = jsonSpy;

    await updateCafeDetails(req, response, jest.fn());
    expect(cafesRepo.updateCafeDetails).toHaveBeenCalledWith(
      cafesData[0].id,
      cafesData[0].name,
      cafesData[0].description,
      cafesData[0].location,
      cafesData[0].logo_file_name,
      cafesData[0].logo
    );
    expect(statusSpy).toHaveBeenCalledWith(200);
    expect(jsonSpy).toHaveBeenCalledWith({
      status: 200,
      message: "SUCCESS",
      data: {
        cafeId: cafesData[0].id,
        name: cafesData[0].name,
        description: cafesData[0].description,
        location: cafesData[0].location,
        logoFileName: cafesData[0].logo_file_name,
        logo: cafesData[0].logo,
      }
    });
  });

  it("should delete a cafe instance, DELETE /cafe/:cafeId", async () => {
    const req = mockRequest({
      params: {
        cafeId: cafesData[0].id
      }
    });
    const response: any = mockResponse();
    // Manually mock status and send methods
    const statusSpy = jest.fn().mockReturnValue(response);
    const jsonSpy = jest.fn();

    response.status = statusSpy;
    response.json = jsonSpy;

    await deleteCafe(req, response, jest.fn());
    expect(cafesRepo.deleteCafe).toHaveBeenCalledWith(
      cafesData[0].id,
    );
    expect(statusSpy).toHaveBeenCalledWith(200);
    expect(jsonSpy).toHaveBeenCalledWith({
      status: 200,
      message: "SUCCESS",
      data: {
        cafeId: cafesData[0].id,
        name: cafesData[0].name,
        description: cafesData[0].description,
        location: cafesData[0].location,
        logoFileName: cafesData[0].logo_file_name,
        logo: cafesData[0].logo,
      }
    });
  });

});
