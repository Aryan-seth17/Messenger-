import dbConnection from "@/lib/dbConnect";
import UserModel from "@/model/User";
import bcrypt from "bcryptjs";
import { sendVerificationCod } from "@/helpers/sendVerificationEmail";
import { success } from "zod";

export async function POST(request: Request) {
  try {
    const { username, email, password } = await request.json();

    const existingUserVerifyedByUsername = await UserModel.findOne({
      username,
      isVerified: true,
    });
    if (existingUserVerifyedByUsername) {
      return Response.json(
        {
          success: false,
          massege: "User already Exist",
        },
        { status: 400 }
      );
    }

    const existingUserByEmail = await UserModel.findOne({ email });
    const verifyCode = Math.floor(100000 + Math.random() * 900000).toString();

    if (existingUserByEmail) {
      if (existingUserByEmail.isVerified) {
        return Response.json(
          {
            success: false,
            massege: " User Already exist with this Email ",
          },
          { status: 500 }
        );
      } else {
        const hasedPassword = await bcrypt.hash(password, 10);
        existingUserByEmail.password = hasedPassword;
        existingUserByEmail.verifyCode = verifyCode;
        existingUserByEmail.verifyCodeExpiry = new Date(Date.now() + 3600000);
        await existingUserByEmail.save();
      }
    } else {
      const hasedPassword = bcrypt.hash(password, 10);
      const ExpiryDate = new Date();
      ExpiryDate.setHours(ExpiryDate.getHours() + 1);

      const newUser = new UserModel({
        username,
        email,
        password: hasedPassword,
        verifyCode: verifyCode,
        verifyCodeExpiry: ExpiryDate,
        isVerified: false,
        isAcceptingMassege: false,
        massages: [],
      });
      await newUser.save();
    }

    // send Verification Email
    const emailResponse = await sendVerificationCod(
      email,
      username,
      verifyCode
    );

    if (!emailResponse.success) {
      return Response.json(
        {
          success: false,
          massege: "Email Arrady Exist",
        },
        { status: 400 }
      );
    }
    return Response.json(
      {
        success: true,
        massege: "User Register Sucssesfuly, please verfy Your Email",
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Error Registreration User", error);
    return Response.json(
      {
        success: false,
        massege: "Error registration User",
      },
      { status: 500 }
    );
  }
}
