import mongoose from "mongoose";

async function connectDB() {
  try {
    const connect = await mongoose.connect("mongodb+srv://parmarnamrataba0_db_user:ikWzOBOu0lfDM7Ql@cluster0.bffbkcl.mongodb.net/emp");

    console.log(" DB connected");

    return connect;
  } catch (error) {
    console.log(error);
  }
}

export default connectDB;
   