import { Router } from "express";
import { auth } from "../../common/middleware/auth.js";
import { createPost, deletePost, updatePost } from "./post.service.js";

const router = Router();

router.post("/", auth, async (req, res) => {
  const result = await createPost(req.body, req.user.id);
  res.json(result);
});

router.patch("/:postId", auth, async (req, res) => {
  const result = await updatePost(req.body, req.user.id, req.params.postId);
  res.json(result);
});

router.delete("/:postId", auth, async (req, res) => {
  const result = await deletePost(req.user.id, req.params.postId);
  res.json(result);
});

export default router;
