const {Sequelize} = require('sequelize')


// Option 3: Passing parameters separately (other dialects)
const sequelize = new Sequelize('football_management', 'root', 'bright1234star', {
  host: 'localhost',
  dialect: 'mysql'
});


module.exports = sequelize;