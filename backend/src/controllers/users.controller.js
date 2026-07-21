const usersService = require("../services/users.service");

const getUsers = (req, res) => {
    const users = usersService.getUsers();

    res.json(users);
};

module.exports = {
    getUsers
};