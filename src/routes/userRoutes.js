const express = require('express');
const { registerUser, authUser,logoutUser } = require('../controllers/userController');
const { protect } = require('../middlewares/authMiddleware'); 

const router = express.Router();

router.post('/register', registerUser);
router.post('/login', authUser);
router.post('/logout', protect, logoutUser);

module.exports = router;