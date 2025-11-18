const qryService = require('../common/queries');
require('dotenv').config();

module.exports.createCategory = async (req, res) => {
  try {
    const { restaurant_id, name, description } = req.body;

    if (!restaurant_id || !name) {
      return res.status(400).json({ error: 'restaurant_id and name are required' });
    }

    const [category] = await qryService.createCategories(restaurant_id,name,description);

    res.status(201).json(category);

  } catch (error) {
    console.error('Error creating category:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};

module.exports.getCategoriesByResta = async (req, res) => {
  try {

    if (!req.query.restaurant_id) {
      return res.status(400).json({ error: 'restaurant_id is required' });
    }

    const categories =  await qryService.getCategoriesByRestId(req.query.restaurant_id);
    
    if (categories.length == 0) {
            return res.status(404).json({ message: 'Categories not found' });
    }

    res.json(categories);


  } catch (error) {
    console.error('Error fetching categories:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};

module.exports.updateCategory = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, description, active , restaurant_id } = req.body;

    const [updated] = await qryService.updateCategoriesById(id,name,description,active,restaurant_id);

    if (!updated) {
      return res.status(404).json({ error: 'Category not found' });
    }

    res.json(updated);
  } catch (error) {
    console.error('Error updating category:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};

module.exports.deleteCategory = async (req, res) => {
  try {
    const { id } = req.params;

    const deleted = await qryService.deleteCategoriesById(id);

    if (!deleted) {
      return res.status(404).json({ error: 'Category not found' });
    }

    res.json({ message: 'Category deleted successfully' });
  } catch (error) {
    console.error('Error deleting category:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};

module.exports.getAllCategories = async (req, res) => {
  try {

          const page = req.query.page;
        const limit = req.query.limit;
        const offset = (page - 1) * limit;
    


    const categories =  await qryService.getAllCategoriesByOwner(req.user.id,limit,offset);
    const totalCount = categories.length > 0 ? parseInt(categories[0].total_count, 10) : 0;

    if (categories.length == 0) {
            return res.status(404).json({ message: 'Categories not found' });
    }
    
        const response = {
            total: totalCount,
            page,
            limit,
            data: categories.map(row => ({
  restaurantObj: {
    id: row.restaurant_id,
    name: row.restaurant_name
  },
  id: row.categories_id,
  name: row.name,
  description: row.description,
  active:row.active
}))
        }
        res.json(response);
   

  } catch (error) {
    console.error('Error fetching categories:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};
