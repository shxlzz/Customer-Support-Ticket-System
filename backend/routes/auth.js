const express = require('express');
const { register, login, createUser } = require('../controllers/authController');
const auth = require('../middleware/auth');

const router = express.Router();

router.post('/register', register);
router.post('/login', login);
router.post('/create-user', auth, createUser);

module.exports = router;
