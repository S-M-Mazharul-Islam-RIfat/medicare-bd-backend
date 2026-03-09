import { Request, Response } from "express";
import catchAsync from "../../shared/catchAsync";
import sendResponse from "../../shared/sendResponse";
import { ScheduleService } from "./schedule.service";
import { IJWTPayload } from "../../types/common";

const insertIntoDB = catchAsync(async (req: Request, res: Response) => {
   const result = await ScheduleService.insertIntoDB(req.body);

   sendResponse(res, {
      statusCode: 201,
      success: true,
      message: "Schedule created successfully!",
      data: result
   })
});


const schedulesForDoctor = catchAsync(async (req: Request & { user?: IJWTPayload }, res: Response) => {
   const options = pickOptions(req.query, ["page", "limit", "sortBy", "sortOrder"]);
   const fillters = pickOptions(req.query, ["startDateTime", "endDateTime"])

   const user = req.user;
   const result = await ScheduleService.schedulesForDoctor(user as IJWTPayload, fillters, options);

   sendResponse(res, {
      statusCode: 200,
      success: true,
      message: "Schedule fetched successfully!",
      meta: result.meta,
      data: result.data
   })
})

const deleteScheduleFromDB = catchAsync(async (req: Request, res: Response) => {
   const result = await ScheduleService.deleteScheduleFromDB(req.params.id as string);

   sendResponse(res, {
      statusCode: 200,
      success: true,
      message: "Schedule deleted successfully!",
      data: result
   })
})


export const ScheduleController = {
   insertIntoDB,
   schedulesForDoctor,
   deleteScheduleFromDB
}