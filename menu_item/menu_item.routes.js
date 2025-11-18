const express = require('express');
const router = express.Router();
const controller = require('./menu_item.controller');


router.post('/',  controller.createMenuItem);
router.get('/',  controller.getMenuItems);
router.put('/:id',  controller.updateMenuItem);
router.delete('/:id',  controller.deleteMenuItem);
router.get('/getAllMenuItem',  controller.getAllMenuItem);

module.exports = router;

