const { Sequelize, DataTypes, Model } = require('sequelize');
const sequelize = require('../database/database');
const Football_Team = require('./football_team');

class Football_player extends Model {}

Football_player.init(
  {
    id: {
        allowNull: false,
        primaryKey: true,
        type: Sequelize.UUID,
        defaultValue: DataTypes.UUIDV4
      },
      playerName: {
        type: Sequelize.STRING,
        allowNull: false
      },
      age: {
        type: Sequelize.STRING,
        allowNull: false
      },
      position: {
        type: Sequelize.STRING,
        allowNull: false
      },
      teamId: {
        type: Sequelize.UUID,
        allowNull: false,
        references: {
          model: 'Football_Teams',
          key: 'id'
        },
        onDelete: "CASCADE",
        onUpdate: "CASCADE"
      },
      createdAt: {
        allowNull: false,
        type: Sequelize.DATE
      },
      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE
      }
  },
  {
    // Other model options go here
    sequelize, // We need to pass the connection instance
    modelName: 'Football_player', // We need to choose the model name
  },
);
Football_Team.hasMany(Football_player, {
  foreignKey: 'teamId',
  as: 'team'
})
Football_player.belongsTo(Football_Team, {
foreignKey: 'teamId',
as: 'team'
})
// Football_Team.hasMany(Football_player)
module.exports = Football_player