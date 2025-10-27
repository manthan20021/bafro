import { dbConection } from "@/lib/db"
import User from "@/lib/models/user.models"
import { NextResponse } from "next/server"
import bcrypt from "bcrypt";

export async function POST(req) {
    try {
    const {restaurantName, email, password} = await req.json()
    await dbConection()
    const existingUser = await await user.findOne({email})

    if(existingUser) return NextResponse.json({ error: "User already exists" }, { status: 400 });

    const hashed = await bcrypt.hash(password, 10)

    const user =  await User.create({restaurantName, email, password: hashed})
    
   return NextResponse.json(
    { status: 201 },
    { success: true, message: "User created successfully", user }
)
    }
    catch (error) {
        console.log("error");
        NextResponse().json(
            {status: 500},
            {success:false, message:"User creation error" }
        )
    }
}
export async function GET(){
await dbConection()
const users = await User.find();
return NextResponse.json(users);
}



