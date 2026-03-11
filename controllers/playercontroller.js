const { where } = require('sequelize');
const playerModel = require('../models/football_player');
const Football_Team = require('../models/football_team');

exports.createPlayer = async (req, res) => {
    try {
        // Extract all the required fields from the request. body
        const { playerName, age, position, teamId} = req.body;
        // create the Player data 
        const playerData = {
            playerName,
            age,
            position,
            teamId,
        }
        //  Create the player record in the database
        const player = await playerModel.create(playerData)
        //  send a response
        res.status(201).json({
            message: 'Player Created successfully',
            data: player
        })
        
    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
    
}

exports.getAllPlayer = async (req, res) => {
    try {
        // Find al player in the database
        const players = await playerModel.findAll({
            include: {model: Football_Team, as: 'team', attributes: ['teamName', 'coachName']}
        })
        // Send a susccess response
        res.status(200).json({
            message:`All players found and the total is: ${players.length}`,
            data: players
        })
    } catch (error) {
        res.status(500).json({
            message: error.message
        })
        
    }
    
};

exports.getOnePlayer = async (req, res) => {
    try {
        // Get the player Id from the params
        const { Id} = req.params;
        // Find the player by Id
        const player = await playerModel.findByPk(Id, {include: {model: Football_Team, as: 'team'}});
        // Check if the player is not found
        if(!player) {
            return res.status(404).json({
                message: 'Player not found'
            })
        }
        // Send a succes response
        res.status(200).json({
            message: 'Player found'
        })
    } catch (error) {
        res.status(500).json({
            message: error.message
        })
        
    }
};
exports.deletePlayer = async (req, res) => {
    try {
        const {id} = req.params;
        if(!id) {
            return res.status(400).json({
                message: 'student does not exist'
            });
        };
        const deleted = await playerModel.destroy({
            where: {id}
        }); 
        res.status(200).json({
            message: 'Player deleted successfully'
        })
    } catch (error) {
        res.status(500).json({
            error: error.message
        })
    }
}