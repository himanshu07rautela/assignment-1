const User = require('../models/User');
const Team = require('../models/Team');

// Seed teams
const teams = [
  new Team({ id: 1, name: 'Engineering' }),
  new Team({ id: 2, name: 'Marketing' })
];

// Seed users
const users = [
  new User({ id: 1, name: 'Alice', team: 1 }),
  new User({ id: 2, name: 'Bob', team: 1 }),
  new User({ id: 3, name: 'Charlie', team: 2 })
];

module.exports = { users, teams };
