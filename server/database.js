const { Low } = require("lowdb");
const { JSONFile } = require("lowdb/node");

const file = "./database/db.json";

const adapter = new JSONFile(file);

const db = new Low(adapter, {
    users: [],
    posts: [],
    comments: []
});

async function connectDB() {
    await db.read();

    db.data ||= {
        users: [],
        posts: [],
        comments: []
    };

    await db.write();

    console.log("Database connected");
}

module.exports = { db, connectDB };