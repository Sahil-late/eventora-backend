import { hash } from 'bcrypt'
import connectDB from "../../../lib/connectDB";
import Register from "../../../models/login";
import {
    generateAccessToken,
    generateRefreshToken,
} from "../../../utils/jwt";



interface RegisterAuthData {
    displayName: string;
    email: string;
    photoURL: string;
    providerId: "password" | "google.com" | "github.com";
    password?: string
}


interface RegisterData {
    fullName: string;
    email: string;
    provider: "password" | "google.com" | "github.com";
    password: string
}

export const registerAuthServ = async (data: RegisterAuthData) => {
    try {
        await connectDB();

        // Check existing user
        const exist = await Register.findOne({
            email: data.email,
        });

        if (exist) {
            const accessToken = generateAccessToken(exist._id.toString());
            const refreshToken = generateRefreshToken(exist._id.toString());
            return {
                status: 200,
                msg: "login successful",
                accessToken,
                refreshToken
            };

        }

        // Create new user
        const user = await Register.create({
            name: data.displayName,
            email: data.email,
            avatar: data.photoURL,
            provider: data.providerId
        });


        const accessToken = generateAccessToken(user._id.toString());
        const refreshToken = generateRefreshToken(user._id.toString());

        console.log(accessToken, refreshToken, 'from register');

        return {
            status: 201,
            msg: "Registration successful",
            user,
            accessToken,
            refreshToken
        };

    } catch (error) {
        console.error("Registration error:", error);

        return {
            status: 500,
            msg: "Registration failed",
        };
    }
};


export const registerServ = async (data: RegisterData) => {
    try {
        await connectDB();

        // Check existing user
        const exist = await Register.findOne({
            email: data.email,
        });

        if (exist) {
            return {
                status: 400,
                msg: `user allredy exists ${exist.provider === 'password' ? '' : "as " + exist.provider.split('.')[0]} `
            };

        }

        if (!data.password) return { status: 400, msg: 'password is required' }
        const hashPass = await hash(data.password, 10)
        // Create new user
        await Register.create({
            name: data.fullName,
            email: data.email,
            password: hashPass,
            provider: data.provider
        });

        return {
            status: 201,
            msg: "Registration successful",
        };

    } catch (error) {
        console.error("Registration error:", error);

        return {
            status: 500,
            msg: "Registration failed",
        };
    }
};


export const loginServ = async (data: RegisterAuthData) => {
    try {
        await connectDB();

        // Check user
        const user = await Register.findOne({
            email: data.email,
        });

        if (!user) {
            return {
                status: 400,
                msg: "Please Register Before Login",

            };
        }

        const accessToken = generateAccessToken(user._id.toString());
        const refreshToken = generateRefreshToken(user._id.toString());

        return {
            status: 201,
            msg: "login successful",
            accessToken,
            refreshToken
        };

    } catch (error) {
        console.error("Registration error:", error);

        return {
            status: 500,
            msg: "Registration failed",
        };
    }
};