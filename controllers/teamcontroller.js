const teamModel = require('../models/football_team')
exports.createTeam = async (req, res) => {
    try {
        // Exract the required field from the request.body 
        const { teamName, coachName} = req.body;
        // create an object with the new details
        const newTeam = {
            teamName,
            coachName
        }
        // Create a new team record in the database
        const Team = await teamModel.create(newTeam);
        // Send a success response
        res.status(201).json({
            message: 'Team Created successfully', 
            data: Team
        })
    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
    
}

exports.getAllTeams = async (req, res) => {
    try {
        // Find all teams in the database
        const teams = await teamModel.findAll();
        // Send success response
        res.status(200).json({
            message: `All teams found and the total is ${teams.length}`,
            data: teams
        }) 
        
    } catch (error) {
        res.status(500).json({
            message: error. message
        })
        
    }
    
};

exports.getOneTeam = async (req, res) => {
    try {
        // Get the team's Id from the params
        const {id} = req.params;
        // Get the team that matches the Id from the datbase
        const team = await teamModel.findByPk(id);
        res.status(200).json({
            message: `Team with ${id} found`,
            data: team
        })
    } catch (error) {
        res.status(500).json({
            message: error. message
        })
        
    }
};