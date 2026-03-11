
// Import express
const express = require('express');

const { createTeam, getAllTeams, getOneTeam } = require('../controllers/teamcontroller');

const Router = express.Router();

Router.post('/create-team', createTeam)

Router.get('/all-teams', getAllTeams)

Router.get('/one-team/:id', getOneTeam)

module.exports = Router