import { getServerSession } from "next-auth";
import { authOptions } from "../auth/[...nextauth]/option";
import dbConnection from "@/lib/dbConnect";
import UserModel from "@/model/User";
import { User } from "next-auth";   // user provide by next-auth
import { json } from "zod";
import { projectUpdate } from "next/dist/build/swc/generated-native";


export async function POST(request:Request) {
    await dbConnection()

     const sessino =await getServerSession(authOptions)
     const user = sessino?.user as User

     if (!sessino || !sessino.user){
        return Response.json({
            success:false,
            message:"Not Authenticated "
        },{status:401})
     }
     const userId = user._id;
     const {acceptessages} = await request.json()

     try {
       const uptadedUser = await UserModel.findByIdAndUpdate(
            userId,
        {  isAcceptingMassege:acceptessages}, 
        {new:true}
     )

     if (!uptadedUser) {
         return Response.json({
            success:false,
            message:"Messege acceptance status failed "
        },{status:401})
     }
     return Response.json({
            success:true,
            message:"Messege acceptance status Update successfuly ",
            uptadedUser
        },{status:200})

     } catch (error) {
        console.log("failed to updating usere status to accept masseges")
        return Response.json({
            success:false,
            message:"failed to updating usere status to accept masseges "
        },{status:500})
     }

}

export async function GET(request:Request) {
    await dbConnection()

     const sessino =await getServerSession(authOptions)
     const user = sessino?.user as User

     if (!sessino || !sessino.user){
        return Response.json({
            success:false,
            message:"NOt Authenticated "
        },{status:401})
     }
     const userId = user._id;

    try {
        const foundUser = await UserModel.findById(userId)
         if (!foundUser) {
             return Response.json({
                success:false,
                message:"User not found "
            },{status:400})
         }
         return Response.json({
                success:true,
                isAccesptingMasege: foundUser.isAcceptingMassege
            },{status:200})
    } catch (error) {
        console.log("failed to updating usere status to accept masseges")
        return Response.json({
            success:false,
            message:"Error in geting massege acceptance status "
        },{status:500})
    }
}