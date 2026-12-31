import mongoose from "mongoose";

async function connectDB() {
  try {
    const connect = await mongoose.connect("");

    console.log(" DB connected");

    return connect;
  } catch (error) {
    console.log(error);
  }
}

export default connectDB;
   