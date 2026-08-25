const { DataTypes } = require("sequelize");

module.exports = (sequelize) => {
    const Student = sequelize.define("Student", {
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
        parentName: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        parentPhone: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        group: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        direction: {
            type: DataTypes.STRING,
            allowNull: true,
        },
        payment: {
            type: DataTypes.INTEGER,
            allowNull: true,
            defaultValue: 0,
        },
        groupId: {
            type: DataTypes.INTEGER,
            allowNull: true,
        },
    });

    return Student;
};