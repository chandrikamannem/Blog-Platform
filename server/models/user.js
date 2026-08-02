const { db } = require("../database");

function createUser(user) {
    db.data.users.push(user);
    return db.write();
}

function findUser(email) {
    return db.data.users.find(user => user.email === email);
}

module.exports = {
    createUser,
    findUser
};