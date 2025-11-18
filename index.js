const express = require('express');
const app = express();
const cors = require('cors');
const bodyparser = require('body-parser');
const authRoutes = require('./auth/auth.routes');
const restaurantRoutes = require('./restaurant/restaurant.routes');
const categoriesRoutes = require('./categories/categories.routes');
const menuItemRoutes = require('./menu_item/menu_item.routes');
const showMenuRoutes = require('./showMenu/showmenu.routes');
const tokenMiddleware = require('./auth/token.middleware');



app.use(cors());
app.use(bodyparser.json());

app.use('/api/auth',authRoutes);
app.use('/api/restaurant',tokenMiddleware,restaurantRoutes);
app.use('/api/categories',tokenMiddleware,categoriesRoutes);
app.use('/api/menuitem',tokenMiddleware,menuItemRoutes);
app.use('/api/showmenu',showMenuRoutes);






app.listen(3000,()=>{
    console.log('running server');
});