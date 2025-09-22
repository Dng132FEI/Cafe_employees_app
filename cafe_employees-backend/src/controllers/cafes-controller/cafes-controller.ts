import { Request, Response, NextFunction } from "express";
import handleResponse from "../handle-response";
import * as cafesRepo from "../../repositories/cafes-repository";
import { DBCafe, Cafe } from "../../models/cafes.model";

/**
 * Controller for GET /cafes?location=<location>.
 * Returns complete list of cafes if location query param is not provided,
 * otherwise return list of cafes from that location.
 * 
 * @param { Request } req req
 * @param { Response } res res
 * @param { NextFunction } next next() function
 */
export const getCafes = async (req: Request, res: Response, next: NextFunction) => {
    try {
        let data = [];
        if (req.query?.location) {
            data = await cafesRepo.getCafesByLocation(req.query?.location as string);
        } else {
            data = await cafesRepo.getAllCafes();
        }
        if (!data) {
            handleResponse(res, 500, "Unable to fetch cafes from the database", null);
        } else {
            handleResponse(res, 200, "SUCCESS", data.map((cafe: DBCafe): Cafe => {
                return {
                    cafeId: cafe.id,
                    name: cafe.name,
                    description: cafe.description,
                    location: cafe.location,
                    logoFileName: cafe.logo_file_name,
                    logo: cafe.logo,
                }
            }));
        };
    } catch (err) {
        next(err); // errorHandling middleware to manage
    }
};

/**
 * Controller for POST /cafe.
 * Adds a new cafe instance into the database.
 * Expected request body:
 * {
 *   name: string;
 *   description: string;
 *   location: string;
 *   logo: string;
 * }
 * 
 * @param { Request } req req
 * @param { Response } res res
 * @param { NextFunction} next next() function
 */
export const addNewCafe = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { name, description, location, logoFileName, logo } = req.body;
        const data = await cafesRepo.addNewCafe(name, description, location, logoFileName, logo);
        if (!data) {
            handleResponse(res, 500, "Unable to add new cafe to database", null);
        } else {
            const returnData = {
                cafeId: data.id,
                name: data.name,
                description: data.description,
                location: data.location,
                logoFileName: data.logo_file_name,
                logo: data.logo,
            };
            handleResponse(res, 200, "SUCCESS", returnData);
        }
    } catch (err) {
        next(err); // errorHandling middleware to manage
    }
};

/**
 * Controller for PUT /cafe/:cafeId.
 * Updates saved cafe details for the given cafeId path parameter.
 * Expected request body:
 * {
 *   name: string;
 *   description: string;
 *   location: string;
 *   logo: string;
 * }
 * 
 * @param { Request } req req
 * @param { Response } res res
 * @param { NextFunction } next next() function
 */
export const updateCafeDetails = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { name, description, location, logoFileName, logo } = req.body;
        const data = await cafesRepo.updateCafeDetails(req?.params?.cafeId, name, description, location, logoFileName, logo);
        if (!data) {
            handleResponse(res, 500, `Unable to update cafe ${req?.params?.cafeId}`, null);
        } else {
            const returnData = {
                cafeId: data.id,
                name: data.name,
                description: data.description,
                location: data.location,
                logoFileName: data.logo_file_name,
                logo: data.logo,
            };
            handleResponse(res, 200, "SUCCESS", returnData);
        }
    } catch (err) {
        next(err); // errorHandling middleware to manage
    }
};

/**
 * Controller for DELETE /cafe/:cafeId.
 * Deletes the cafe with the given cafeId (in path param).
 * 
 * @param { Request } req req
 * @param { Response } res res
 * @param { NextFunction } next next() function
 */
export const deleteCafe = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const data = await cafesRepo.deleteCafe(req?.params?.cafeId);
        if (!data) {
            handleResponse(res, 500, `Unable to delete cafe ${req?.params?.cafeId} from database`, null);
        } else {
            const returnData = {
                cafeId: data.id,
                name: data.name,
                description: data.description,
                location: data.location,
                logoFileName: data.logo_file_name,
                logo: data.logo,
            };
            handleResponse(res, 200, "SUCCESS", returnData);
        }
    } catch (err) {
        next(err); // errorHandling middleware to manage
    }
};