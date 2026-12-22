import env from "./env.config.js";
import { connect } from "mongoose";
import { DB_NAME } from "../constants/db.constants.js";

const connectDB = async () => {
  try {
    const connectionInstance = await connect(env.mongodbUri, { dbName: DB_NAME });
    console.log(
      `MongoDB connected successfully: ${connectionInstance.connection.host}`,
    );
  } catch (error) {
    throw new Error("MongoDB connection error");
  }
};

export default connectDB;
