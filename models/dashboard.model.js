const { DataTypes } = require("sequelize");

module.exports = (sequelize) => {
    const Dashboard = sequelize.define("Dashboard", {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true,
        },
        totalStudents: {
            type: DataTypes.INTEGER,
            defaultValue: 0,
        },
        totalTeachers: {
            type: DataTypes.INTEGER,
            defaultValue: 0,
        },
        totalGroups: {
            type: DataTypes.INTEGER,
            defaultValue: 0,
        },
        activeCourses: {
            type: DataTypes.INTEGER,
            defaultValue: 0,
        },
    });

    return Dashboard;
};