import { Request, Response } from "express";
import catchAsync from "../../shared/catchAsync";
import { UserService } from "./user.service";
import sendResponse from "../../shared/sendResponse";
import { userFilterableFields } from "./user.constant";

const createPatient = catchAsync(async (req: Request, res: Response) => {
   const result = await UserService.createPatient(req);
   sendResponse(res, {
      statusCode: 201,
      success: true,
      message: "Patient Created Successfully",
      data: result
   })
})

const createAdmin = catchAsync(async (req: Request, res: Response) => {

   const result = await UserService.createAdmin(req);
   sendResponse(res, {
      statusCode: 201,
      success: true,
      message: "Admin Created successfuly!",
      data: result
   })
});

const createDoctor = catchAsync(async (req: Request, res: Response) => {

   const result = await UserService.createDoctor(req);
   sendResponse(res, {
      statusCode: 201,
      success: true,
      message: "Doctor Created successfuly!",
      data: result
   })
});

const getAllFromDB = catchAsync(async (req: Request, res: Response) => {
   const filters = pickOptions(req.query, userFilterableFields);
   const options = pickOptions(req.query, ["page", "limit", "sortBy", "sortOrder"]);
   const result = await UserService.getAllFromDB(filters, options);
   sendResponse(res, {
      statusCode: 200,
      success: true,
      message: "User Retrive Successfully",
      data: result
   })
})


export const UserController = {
   createPatient,
   createAdmin,
   createDoctor,
   getAllFromDB
}