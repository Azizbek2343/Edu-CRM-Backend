const Sequelize = require("sequelize");
const sequelize = require("../config/database");

const Student = require("./student.model")(sequelize, Sequelize);
const Teacher = require("./teacher.model")(sequelize, Sequelize);
const Group = require("./group.model")(sequelize, Sequelize);
const Dashboard = require("./dashboard.model")(sequelize, Sequelize);
const Auth = require("./auth.model")(sequelize, Sequelize);
const Payment = require("./payment.model")(sequelize, Sequelize);
const Schedule = require("./schedule.model")(sequelize, Sequelize);

Group.hasMany(Student, { foreignKey: "groupId" });
Student.belongsTo(Group, { foreignKey: "groupId" });

Student.hasMany(Payment, { foreignKey: "studentId", as: "payments" });
Payment.belongsTo(Student, { foreignKey: "studentId", as: "student" });

Teacher.hasMany(Group, { foreignKey: "teacherId" });
Group.belongsTo(Teacher, { foreignKey: "teacherId" });

module.exports = {
    Student,
    Teacher,
    Group,
    Dashboard,
    Auth,
    Payment,
    Schedule,
    sequelize
};