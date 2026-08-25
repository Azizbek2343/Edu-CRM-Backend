const { DataTypes } = require("sequelize");

module.exports = (sequelize) => {
    const Group = sequelize.define("Group", {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
        },
        name: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        students: {
            type: DataTypes.INTEGER,
            allowNull: false,
        },
        teacher: {
            type: DataTypes.STRING,
            allowNull: false,
        },
        teacherId: {
            type: DataTypes.INTEGER,
            allowNull: false,
        },
        speciality: {
            type: DataTypes.STRING,
            allowNull: false,
        },
    });

    return Group;
};