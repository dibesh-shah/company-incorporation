import { Request, Response, NextFunction } from "express";

const errorHandling = (
  err: any,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  console.error(err);

  res.status(500).json({
    message: err.message || "Something went wrong",
  });
};

export default errorHandling;