const { db } = require("../database");

function createPost(post) {
    db.data.posts.push(post);
    return db.write();
}

function getPosts() {
    return db.data.posts;
}

function findPost(id) {
    return db.data.posts.find(post => post.id === id);
}

function deletePost(id) {
    db.data.posts = db.data.posts.filter(post => post.id !== id);
    return db.write();
}

function updatePost(id, updatedData) {
    const post = db.data.posts.find(post => post.id === id);

    if (post) {
        post.title = updatedData.title;
        post.content = updatedData.content;
        post.author = updatedData.author;
    }

    return db.write();
}

module.exports = {
    createPost,
    getPosts,
    findPost,
    deletePost,
    updatePost
};