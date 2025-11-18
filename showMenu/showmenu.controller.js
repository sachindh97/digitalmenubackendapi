const qryService = require('../common/queries');
require('dotenv').config();

module.exports.getMenuDetailsByRestaurant = async (req, res) => {
    try {
        const { restaurant_id, owner_id } = req.body;

        if (!restaurant_id) {
            return res.status(400).json({ message: 'restaurant id is required' });
        }
        if (!owner_id) {
            return res.status(400).json({ message: 'Owner id is required' });
        }

        const result = await qryService.getAllMenuDetails(restaurant_id, owner_id)
        
   const restaurantsMap = new Map();

result.forEach(row => {
  // ✅ Find or create restaurant
  if (!restaurantsMap.has(row.restaurant_id)) {
    restaurantsMap.set(row.restaurant_id, {
      restaurant_id: row.restaurant_id,
      restaurant_name: row.restaurant_name,
      categories: new Map() // store categories as Map for fast lookup
    });
  }

  const restaurant = restaurantsMap.get(row.restaurant_id);

  // ✅ Find or create category
  if (!restaurant.categories.has(row.category_id)) {
    restaurant.categories.set(row.category_id, {
      category_id: row.category_id,
      category_name: row.category_name,
      MenuDetails: []
    });
  }

  const category = restaurant.categories.get(row.category_id);

  // ✅ Push menu item
  category.MenuDetails.push({
    menuitem_id: row.menuitem_id,
    menuname: row.menuitem_name,
    menuprice:row.menuprice,
    menuisveg:row.menuisveg
  });
});

// 🔹 Convert Maps back to arrays
const restaurants = Array.from(restaurantsMap.values()).map(r => ({
  ...r,
  categories: Array.from(r.categories.values())
}));


const [restaurantObj] = restaurants; 

        res.status(201).json(restaurantObj);
    } catch (error) {
        console.error('Error creating restaurant:', error);
        res.status(500).json({ message: 'Server error' });
    }
}