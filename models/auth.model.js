const { DataTypes } = require("sequelize");

module.exports = (sequelize) => {
    const Auth = sequelize.define("Auth", {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
        },
        username: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        password: {
            type: DataTypes.STRING,
            allowNull: false,
        },
    });

    return Auth;
};