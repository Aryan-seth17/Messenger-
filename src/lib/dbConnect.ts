 import { promises } from "dns";
 import mongoose from "mongoose";



 type ConectionObject = {
     isConnected?: number
 }

 const connection:ConectionObject = {}

 async function dbConnection():Promise<void> {

     try {
        const db = await mongoose.connect(process.env.MONGODB_URL||'',{})
        connection.isConnected = db.connections[0].readyState
        console.log("DB Connection OK")

     } catch (error) {
         console.error("DB connection faild ",error)
         process.exit(1)
     }
    
 }

 export default dbConnection



//re_eMv62FE5_FUvFFMvKGVyGYRMTNxTbA5RM  = API key For email

 

 