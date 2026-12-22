import { createServer } from "http";
import env from "./config/env.config.js";
import connectDB from "./config/db.config.js";
import UserModel from "./model/user.model.js";
import { getBodyService, sendService } from "./services/user.service.js";

const { port } = env;
const server = createServer(async (req, res) => {
  const { method, url } = req ?? "";
  const match = url?.match(/^\/users\/(\d+)$/);

  // checking server running
  if (method === "GET" && url === "/") {
    try {
      return sendService(res, 200, {
        success: true,
        message: "Server is running",
      });
    } catch (error) {
      if (error instanceof Error) {
        return sendService(res, 500, {
          success: false,
          message: "Internal server error.",
        });
      }
    }
  }

  // get methord
  if (method === "GET" && url === "/users") {
    try {
      const users = await UserModel.find().sort({ createdAt: -1 });

      return sendService(res, 200, {
        success: true,
        message: "Users fetched successfully",
        data: users,
      });
    } catch (error: unknown) {
      if (error instanceof Error) {
        console.error(`Error occurred: ${error}`);
        return sendService(res, 500, {
          success: false,
          message: "Internal server error",
        });
      }
    }
  }

  // post methord
  if (method === "POST" && url === "/users") {
    try {
      const body = await getBodyService(req);

      const user = await UserModel.create({
        id: body.id,
        name: body.name,
        email: body.email,
      });
      await user.save();

      return sendService(res, 201, {
        success: true,
        message: "User created successfully",
        user: user,
      });
    } catch (error: unknown) {
      if (error instanceof Error) {
        console.error(`Error occurred: ${error}`);
        return sendService(res, 400, { message: "invalid JSON" });
      }
    }
  }

  // put methord
  if (method === "PUT" && match) {
    try {
      const id = Number(match[1]);
      const body = await getBodyService(req);
      const user = await UserModel.findOne({ id });

      if (!user) {
        return sendService(res, 404, {
          success: false,
          message: "user not found",
        });
      }

      const updatedUser = await UserModel.findByIdAndUpdate(
        user._id,
        { name: body.name, email: body.email },
        { new: true },
      );
      await updatedUser?.save();

      return sendService(res, 200, {
        success: true,
        message: "User updated successfully",
        updatedUser,
      });
    } catch (error) {
      return sendService(res, 400, {
        success: false,
        message: "Invalid JSON",
      });
    }
  }

  // delete methord
  if (method === "DELETE" && match) {
    try {
      const id = Number(match[1]);
      const user = await UserModel.findOne({ id });

      if (!user) {
        return sendService(res, 404, {
          success: false,
          message: "user not found",
        });
      }

      const deletedUser = await UserModel.findByIdAndDelete(user._id)

      return sendService(res, 200, {
        success: true,
        message: "User deleted successfully",
        deletedUser,
      });
    } catch (error) {
      return sendService(res, 500, {
        success: false,
        message: "Internal server error",
      });
    }
  }
});

const startServer = async () => {
  try {
    await connectDB();
    server.listen(port, () => {
      console.log(`server is running on port: ${port}`);
    });
  } catch (error) {
    console.error("MongoDB connection error");
  }
};

startServer();
