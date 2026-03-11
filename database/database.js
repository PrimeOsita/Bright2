const {Sequelize} = require('sequelize')
require('dotenv').config()

const Name = process.env.NAME;
const userName = process.env.USERNAME;
const password = process.env.PASSWORD;
const host = process.env.HOST;

const sequelize = new Sequelize(Name, userName, password, {
  host: host,
  dialect: 'mysql'
});
module.exports = sequelize;