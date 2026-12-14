import { Request, Response, NextFunction } from "express";
import connectDB from "../lib/connectDB";
import Register from '../models/login'
import jwt from "jsonwebtoken";

interface JwtPayload {
  sub: string;
}

declare global {
  namespace Express {
    interface Request {
      userId?: string;
    }
  }
}

export {};

export const isAuthenticated = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const token = req.cookies?.accessToken;
    console.log(token,'is');
    
    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Authentication required",
      });
    }

    const decoded = jwt.verify(
      token,
      process.env.ACCESS_TOKEN_SECRET!
    ) as JwtPayload;

    req.userId = decoded.sub;

    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: "Invalid or expired access token",
    });
  }
};


export const isAdmin = async(
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    await connectDB()
    const id = req.userId;

    if (!id) {
      return res.status(401).json({
        success: false,
        message: "Authentication required",
      });
    }

    const admin = await Register.findById(id)
    if(admin?.role === 'user') return res.status(400).json({msg:'sorry but this data can be only access by admins'})
    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: "Invalid or expired access token",
    });
  }
};