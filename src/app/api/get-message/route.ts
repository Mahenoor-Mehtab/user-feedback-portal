import { getServerSession } from "next-auth";
import { authOptions } from "../auth/[...nextauth]/options";
import dbConnected from "@/lib/db";
import UserModel from "@/model/User";
import { User } from "next-auth";
import mongoose from "mongoose";
import { success } from "zod";

export async function GET(request: Request) {
  await dbConnected();

  const session = await getServerSession(authOptions);
  const user = session?.user;
  if (!session || !user) {
    return Response.json(
      {
        success: false,
        message: "Not authenticated",
      },
      {
        status: 401,
      }
    );
  }

//  actually yaha se mai aggreation pipeline use karne ja rahi hu  to yaha agr user.id string me hogi to usme error na aaye to mongoose ke object me maine convert kr di
  const userId = new mongoose.Types.ObjectId(user._id)
try{
    const user = await UserModel.aggregate([
        {$match: {id: userId}},
        {$unwind: "$messages"}, // isme jo array hote usko divide karke proper object ka collection deta h 
        { $sort: {'messages.createdAt':-1} },
        {$group: {_id: '$_id', message: {$push: "$messages"}}}
    ])

    if(!user || user.length === 0 ){
        return Response.json(
            {success: false,
                message: "User not found"
            },
            {
                status: 401
            }
        )
    }

    return Response.json(
            {success: true,
                message: user[0].messages
            },
            {
                status: 200
            }
        )
    } catch (error) {
    console.log("error message during getting:", error);
    return Response.json(
      {
        success: false,
        message: "Internal server error",
      },
      {
        status: 500,
      }
    );
  }
}