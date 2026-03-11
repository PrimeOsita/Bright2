
// Import express
const express = require('express');
const { createTeam, getAllTeams, getOneTeam, updateTeam, deleteTeam } = require('../controllers/teamcontroller');
const Router = express.Router();
Router.post('/create-team', createTeam)
Router.post('/update/:id', updateTeam)
Router.delete('/delete/:id', deleteTeam)
Router.get('/all-teams', getAllTeams)
Router.get('/one-team/:id', getOneTeam)
module.exports = Router