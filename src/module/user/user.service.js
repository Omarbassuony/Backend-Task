import {
  comparePassword,
  generateHash,
} from "../../common/utils/generateHash.js";
import { generateToken } from "../../common/utils/token.js";
import { userModel } from "../../database/model/user.model.js";

export const createUser = async (data) => {
  const { name, email, password } = data;
  const exsistUser = await userModel.findOne({ email });
  if (exsistUser) {
    return { message: "User already exists" };
  }
  const hashedPassword = await generateHash(password);
  const user = await userModel.create({
    name,
    email,
    password: hashedPassword,
  });
  return { message: "User created successfully", data: user };
};

export const loginUser = async (data) => {
  const { email, password } = data;
  const user = await userModel.findOne({ email });
  if (!user) {
    return { message: "User not found" };
  }
  const isMatch = await comparePassword(password, user.password);
  if (!isMatch) {
    return { message: "Invalid credentials" };
  }
  const token = await generateToken(user);
  return { message: "logged in successfully", token };
};

export const updateUser = async (id, data) => {
  const user = await userModel.findById(id);
  if (!user) return { message: "User not found" };

  const { name, email } = data;
  if (name) user.name = name;
  if (email) user.email = email;

  await user.save();
  return { message: "User updated successfully", data: user };
};

export const deleteUser = async (id) => {
  const user = await userModel.findById(id);
  if (!user) return { message: "User not found" };
  await user.deleteOne();
  return { message: "User deleted successfully", data: user };
};
