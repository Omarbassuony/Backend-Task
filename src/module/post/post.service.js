import { postModel } from "../../database/model/post.model.js";

export const createPost = async (data, id) => {
  const { title, content } = data;
  if (!title || !content) {
    return { message: "not created" };
  }
  const post = await postModel.create({ title, content, userId: id });
  return { message: "Post created successfully", data: post };
};

export const updatePost = async (data, id, postId) => {
  const { title, content } = data;
  const post = await postModel.findOne({ _id: postId });
  if (!post) return { message: "post not found" };
  if (id !== post.userId.toString()) {
    return { message: "Unauthorized" };
  }
  if (title) post.title = title;
  if (content) post.content = content;
  await post.save();
  return { message: "post updated successfully", data: post };
};

export const deletePost = async (id, postId) => {
  const post = await postModel.findOne({ _id: postId });
  if (!post) return { message: "post not found" };
  if (id !== post.userId.toString()) {
    return { message: "Unauthorized" };
  }
  await post.deleteOne();
  return { message: "post deleted successfully", data: post };
};
