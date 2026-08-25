const { DataTypes } = require("sequelize");

module.exports = (sequelize) => {
    const Teacher = sequelize.define("Teacher", {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
        },
        fullName: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        phone: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        students: {
            type: DataTypes.INTEGER,
            allowNull: false,
            defaultValue: 0,
        },
        groups: {
            type: DataTypes.INTEGER,
            allowNull: false,
            defaultValue: 0,
        },
    });

    return Teacher;
};