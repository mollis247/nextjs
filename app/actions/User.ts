"use server"

import { redirect } from "next/navigation"
import { revalidatePath } from "next/cache"
import { dbConnect } from "../lib/dbConnect"
import UserModel from "../models/user"

export const registerUser = async(form: {
    firstname:string;
    lastname:string;
    email:string;
    password:string;
 })=>{
    "use server"

    await dbConnect()
    const firstname = form.firstname
    const lastname = form.lastname
    const email = form.email
    const password = form.password

    await UserModel.create({firstname,lastname,email,password})

    redirect("/")
}

export const deleteUser = async(formData: FormData) => {
    "use server"
    
    const userId = formData.get("userId")
    await dbConnect()
    await UserModel.findByIdAndDelete(userId)
    
    revalidatePath("/user")
    redirect("/user")
}