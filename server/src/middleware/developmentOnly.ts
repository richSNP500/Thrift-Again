import { Request, Response, NextFunction } from "express";

const developmentOnly = (
  _req: Request,
  res: Response,
  next: NextFunction
): void => {
  if (process.env.NODE_ENV === "production") {
    res.status(403).json({
      success: false,
      message: "Product management requires administrator authentication.",
    });
    return;
  }

  next();
};

export default developmentOnly;
