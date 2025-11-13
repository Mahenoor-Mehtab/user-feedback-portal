import { getServerSession } from "next-auth";
import { authOptions } from "../auth/[...nextauth]/options";
import dbConnected from "@/lib/db";
import UserModel from "@/model/User";
import { User } from "next-auth";
import { success } from "zod";

export async function POST(request: Request){
    await dbConnected();

    const session = getServerSession(authOptions)
    const user = session?.user 
    if(!session || !user){
        return Response.json({
            success:false,
            message: "Not authenticated"
        },{
            status:401
        })
    }

    const userId = user._id
    const {acceptingMessages} = await request.json();

    try{

    }catch(error){

console.log("failed to update user status to accept messages");
return Response.json({
    success:false,
    message:""
})
    }
}