const express = require('express');
const router = express.Router();
const controller = require('./restaurant.controller');
const authMiddleware = require('../common/authMiddleware');


router.post('/', controller.createRestaurant);
router.get('/', controller.getRestaurantByOwnerId);
router.put('/:id', controller.updateRestaurantById);
router.delete('/:id', controller.deleteRestaurantById);
router.get('/restaurantLookup', controller.getRestaurantLookup);


module.exports = router;
