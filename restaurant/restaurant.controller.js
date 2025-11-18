const qryService = require('../common/queries');
require('dotenv').config();

module.exports.createRestaurant = async (req, res) => {
    try {
        const { name, address, phone, owner_id } = req.body;

        if (!name) {
            return res.status(400).json({ message: 'Name is required' });
        }

        const [restaurant] = await qryService.createRestaurant(name, address, phone, req.user.id);

        res.status(201).json(restaurant);
    } catch (error) {
        console.error('Error creating restaurant:', error);
        res.status(500).json({ message: 'Server error' });
    }
}

module.exports.getRestaurantByOwnerId = async (req, res) => {
    
    try {
        const page = req.query.page;
        const limit = req.query.limit;
        const offset = (page - 1) * limit;

        const restaurant = await qryService.getRestaurantByOwnerId(req.user.id, limit, offset);

        const totalCount = restaurant.length > 0 ? parseInt(restaurant[0].total_count, 10) : 0;

        if (restaurant.length == 0) {
            return res.json({status:true, message: 'Restaurant not found' });
        }

        const response = {
            total: totalCount,
            page,
            limit,
            data: restaurant.map(c => ({
                id: c.id,
                name: c.name,
                address: c.address,
                phone: c.phone,
                active: c.is_active
            }))
        }
        res.json(response);
    } catch (error) {
        console.error('Error fetching restaurant:', error);
        res.status(500).json({ message: 'Server error' });
    }
}

module.exports.updateRestaurantById = async (req, res) => {

    try {

        const data = {
            name: req.body.name,
            address: req.body.address,
            phone: req.body.phone,
            is_active: req.body.is_active,
            owner_id: req.user.id,
            id: req.params.id
        }

        const [updated] = await qryService.updateRestaurantById(data);

        if (!updated) {
            return res.status(404).json({ message: 'Restaurant not found or not yours' });
        }

        res.json(updated);
    } catch (error) {
        console.error('Error updating restaurant:', error);
        res.status(500).json({ message: 'Server error' });
    }
}


module.exports.deleteRestaurantById = async (req, res) => {

    try {
        const [deleted] = await qryService.deleteRestaurantById(req.params.id);

        if (!deleted) {
            return res.status(404).json({ status:false, message: 'Restaurant not found or not yours' });
        }
        res.json({ status:true, message: 'Restaurant Deleted' });
    } catch (error) {
        console.error('Error deleting restaurant:', error);
        res.status(500).json({ status:false,message: 'Server error' });
    }
}


module.exports.getRestaurantLookup = async (req, res) => {

    try {

        

        const restaurant = await qryService.getAllRestaurantByOwnerId(req.user.id);
        
        if (restaurant.length == 0) {
            return res.status(404).json({ message: 'Restaurant not found' });
        }

        res.json(restaurant);
    } catch (error) {
        console.error('Error fetching restaurant:', error);
        res.status(500).json({ message: 'Server error' });
    }
}