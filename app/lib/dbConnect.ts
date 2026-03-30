import mongoose from "mongoose"


export const dbConnect = async () => {
    const MONGODB_URI = process.env.DATABASE_URL

    const connection = await mongoose.connect(MONGODB_URI!, {
        
    })
    return connection
}