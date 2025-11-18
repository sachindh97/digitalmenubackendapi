const express = require('express');
const router = express.Router();
const controller = require('./categories.controller');
const authMiddleware = require('../common/authMiddleware');


router.post('/', controller.createCategory);
router.get('/', controller.getCategoriesByResta);
router.put('/:id', controller.updateCategory);
router.delete('/:id', controller.deleteCategory);
router.get('/allCategoriesList',controller.getAllCategories);


module.exports = router;
