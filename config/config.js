
require('dotenv').config()

const Name = process.env.NAME;
const userName = process.env.USERNAME;
const password = process.env.PASSWORD;
const host = process.env.HOST;

module.exports = {
  "development": {
    "username": Name,
    "password": password,
    "database": userName,
    "host": host,
    "dialect": "mysql"
  },
  "test": {
    "username": "root",
    "password": null,
    "database": "database_test",
    "host": "127.0.0.1",
    "dialect": "mysql"
  },
  "production": {
    "username": "root",
    "password": null,
    "database": "database_production",
    "host": "127.0.0.1",
    "dialect": "mysql"
  }
}
