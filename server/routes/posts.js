const express = require("express");

const {
    createPost,
    getPosts,
    deletePost,
    updatePost
} = require("../models/Post");

const router = express.Router();


// Create Blog Post
router.post("/", async (req, res) => {
    const { title, content, author } = req.body;

    const post = {
        id: Date.now(),
        title,
        content,
        author,
        createdAt: new Date()
    };

    await createPost(post);

    res.json({
        message: "Post created successfully",
        post
    });
});


// Get All Posts
router.get("/", (req, res) => {
    const posts = getPosts();

    res.json(posts);
});


// Delete Post
router.delete("/:id", async (req, res) => {
    await deletePost(Number(req.params.id));

    res.json({
        message: "Post deleted successfully"
    });
});


// Update Post
router.put("/:id", async (req, res) => {
    const { title, content, author } = req.body;

    await updatePost(Number(req.params.id), {
        title,
        content,
        author
    });

    res.json({
        message: "Post updated successfully"
    });
});


module.exports = router;