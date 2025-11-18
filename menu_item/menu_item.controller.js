const qryService = require('../common/queries');
require('dotenv').config();

module.exports.createMenuItem = async (req, res) => {
  try {
    const { category_id, name, description, price, image_url,isveg } = req.body;

    if (!category_id || !name || !price) {
      return res.status(400).json({ error: 'category_id, name, and price are required' });
    }

    const [menuItem] = await qryService.createMenuItem(category_id, name, description, price, image_url,isveg)

    res.status(201).json(menuItem);
  } catch (error) {
    console.error('Error creating menu item:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};

module.exports.getMenuItems = async (req, res) => {
  try {
    const { category_id } = req.query;

    if (!category_id) {
            return res.status(400).json({ message: 'category id is required' });
    } 
    const menuItems =  await qryService.getMenuItemById(category_id);
    res.json(menuItems);
  } catch (error) {
    console.error('Error fetching menu items:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};

module.exports.updateMenuItem = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, description, price, image_url, active,isveg } = req.body;

    const [updated] = await qryService.updateMenuItem(id,name,description,price,image_url,active,isveg)

    if (!updated) {
      return res.status(404).json({ error: 'Menu item not found' });
    }

    res.json(updated);
  } catch (error) {
    console.error('Error updating menu item:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};

module.exports.deleteMenuItem = async (req, res) => {
  try {
    const { id } = req.params;

    const deleted = await qryService.deleteMenuItem(id);

    if (!deleted) {
      return res.status(404).json({ error: 'Menu item not found' });
    }

    res.json({ message: 'Menu item deleted successfully' });
  } catch (error) {
    console.error('Error deleting menu item:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};


module.exports.getAllMenuItem = async (req, res) => {
  try {

          const page = req.query.page;
        const limit = req.query.limit;
        const offset = (page - 1) * limit;
    

    

    const menuitemData =  await qryService.getAllMenuItemByOwner(req.user.id,limit,offset);
    const totalCount = menuitemData.length > 0 ? parseInt(menuitemData[0].total_count, 10) : 0;
    
    if (menuitemData.length == 0) {
            return res.status(404).json({ message: 'Menu Item not found' });
    }

    
   
        const response = {
            total: totalCount,
            page,
            limit,
            data: menuitemData.map(({ total_count, ...rest }) => rest)
        }

    
    res.json(response);


  } catch (error) {
    console.error('Error fetching menuitem:', error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
};