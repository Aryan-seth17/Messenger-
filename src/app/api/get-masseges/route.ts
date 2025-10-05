import { getServerSession } from "next-auth";
import { authOptions } from "../auth/[...nextauth]/option";
import dbConnection from "@/lib/dbConnect";
import UserModel from "@/model/User";
import { User } from "next-auth";   // user provide by next-auth
import mongoose from "mongoose";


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
     const userId = new mongoose.Types.ObjectId(user._id);   

     try {
        const user = await UserModel.aggregate([
            {$match:{_id:userId}},
            {$unwind:'$massages'},
            {$sort:{'massages.createdAt':-1}},
            {$group:{_id:'$_id',messages:{$push:'massages'}}}
        ])

          if (!user || user.length===0) {
            return Response.json({
            success:false,
            message:"User not found "
        },{status:401})
     }
        return Response.json({
            success:true,
            message:user[0].messages
        },{status:200})

     } catch (error) {
         console.log("An accepted Error", error)
        return Response.json({
            success:false,
            message:"An accepted error"
        },{status:500})

     }
}