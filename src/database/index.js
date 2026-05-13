import mongoose from "mongoose";
import { MONGO_URI } from "../../config/env.service.js";


export const connectDB = async () => {
    await mongoose.connect(MONGO_URI);
    console.log("✅ MongoDB connected");
};


export const create = async (Model, data) => {
    const doc = new Model(data);
    return await doc.save();
};

export const findOne = async (Model, query) => {
    return await Model.findOne(query);
};


export const update = async (Model, query, data) => {
    return await Model.findOneAndUpdate(query, data, { new: true });
};

export const deleteDoc = async (Model, query) => {
    return await Model.findOneAndDelete(query);
};
