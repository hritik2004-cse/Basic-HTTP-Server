import dotenv from "dotenv";
dotenv.config();

const PORT = Number(process.env.PORT);
const { MONGODB_URI } = process.env;

if (!Number.isInteger(PORT)) {
  throw new Error("Port number is not defined");
}

if (!MONGODB_URI) {
  throw new Error("MongoDB URI is not defined");
}

const env = {
  port: PORT,
  mongodbUri: MONGODB_URI,
};

export default env;
