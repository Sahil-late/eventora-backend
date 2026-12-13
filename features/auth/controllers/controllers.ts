import type { Request, Response, NextFunction } from "express"
import { registerAuthServ,registerServ } from '../services/services'
import {
  verifyRefreshToken,
  generateAccessToken,
} from "../../../utils/jwt";

export const registerAuth = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const data = req.body
        const { msg, status,refreshToken,accessToken } = await registerAuthServ(data)
        res.cookie("refreshToken", refreshToken, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
            maxAge: 7 * 24 * 60 * 60 * 1000,
        });

        res.cookie("accessToken", accessToken, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
            maxAge:   5 * 60 * 1000,
        });
        console.log(status,msg);
        return res.status(status).json({ msg })
    } catch (error) {
        next(error)
    }
}

export const register = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const data = req.body
        const { msg, status} = await registerServ(data)
        return res.status(status).json({ msg })
    } catch (error) {
        next(error)
    }
}

export const login = (req: Request, res: Response, next: NextFunction) => {
    try {

    } catch {

    }
}


export const me = (req: Request, res: Response, next: NextFunction) => {
    try {
        return res.status(200).json({msg:'login success'})
    } catch(error) {
        next(error)
    }
}



export const refreshAccessToken = (
  req: Request,
  res: Response
) => {
  try {
    const refreshToken = req.cookies?.refreshToken;
    console.log(req.cookies);
    

    if (!refreshToken) {
      return res.status(401).json({
        message: "Refresh token missing",
      });
    }

    const decoded = verifyRefreshToken(refreshToken);

    const accessToken = generateAccessToken(decoded.userId);

    return res.status(200).json({
      success: true,
      accessToken,
    });
  } catch {
    return res.status(401).json({
      success: false,
      message: "Invalid or expired refresh token",
    });
  }
};


export const logout = async (req: Request, res: Response, next: NextFunction) => {
    try {

        res.clearCookie("refreshToken", {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
            maxAge: 7 * 24 * 60 * 60 * 1000,
        });

        res.clearCookie("accessToken", {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
            maxAge:   5 * 60 * 1000,
        });
        
        return res.status(201).json({ msg:'logout successful' })
    } catch (error) {
        next(error)
    }
}