var express = require('express');
const userCntroller = require('../controllers/userController');
var router = express.Router();
const controller = new userCntroller()
/* GET home page. */
router.get('/', controller.getAllUsers);

module.exports = router;
