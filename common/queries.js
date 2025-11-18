const db = require('./dbconnect');



const getUserByEmail = (email) => {
  return db('users').where({ email }).first();
};

const createUser = (email, passwordHash) => {
  return db('users')
    .insert({email, password_hash: passwordHash })
    .returning('*');
};


const createRestaurant = async (name,address,phone,owner_id)=>{
return await db('restaurants')
      .insert({
        name,
        address,
        phone,
        owner_id, 
      })
      .returning('*');
}  

const getRestaurantByIdActive = async (id)=> {
return await db('restaurants')
      .where({ id:id, is_active: true })
      .first()
} 

const getRestaurantByOwnerId = async (owner_id,limit,offset)=> {
return await db('restaurants').select('id','name','address','phone','is_active', db.raw('COUNT(*) OVER() as total_count'))
      .where({ owner_id:owner_id,is_delete:false})
      .orderBy('id','desc')
      .limit(limit) 
      .offset(offset);
} 

const updateRestaurantById = async (data)=>{
return await db('restaurants')
      .where({ id: data.id, owner_id: data.owner_id })
      .update({
        name:data.name,
        address:data.address,
        phone:data.phone,
        is_active:data.is_active,
        updated_at: db.fn.now(),
      })
      .returning('*');
} 

const deleteRestaurantById = async (id)=>{
    return await db('restaurants')
      .where({ id: id })
      .update({ is_delete: true, updated_at: db.fn.now() })
      .returning('*');
}

const createCategories = async (restaurant_id,name,description)=>{
   return await db('categories')
      .insert({
        restaurant_id,
        name,
        description
      })
      .returning('*');
}

const getCategoriesByRestId = async (restaurant_id)=>{
    return db('categories').select('*')
                .where({ restaurant_id }).orderBy('id','desc');
}

const updateCategoriesById = async (id,name,description,active,restaurant_id)=>{
    return await db('categories')
      .where({ id })
      .update({
        name,
        description,
        active,
        restaurant_id,
        updated_at: db.fn.now()
      })
      .returning('*');
}

const  deleteCategoriesById = async (id)=>{
   return await  db('categories')
      .where({ id: id })
      .update({ active: false, updated_at: db.fn.now() })
      .returning('*');
}

const createMenuItem =  async (category_id,name,description,price,image_url,isveg)=>{
    return await db('menu_items')
      .insert({
        category_id,
        name,
        description,
        price,
        image_url,
        isveg
      })
      .returning('*');
}

const getMenuItemById = async (category_id)=>{
    return await db('menu_items').select('*').where({category_id});
}

const updateMenuItem = async (id,name,description,price,image_url,active,isveg)=>{
   return await db('menu_items')
          .where({ id })
          .update({
            name,
            description,
            price,
            image_url,
            active,
            isveg,
            updated_at: db.fn.now()
          })
          .returning('*');
}

const deleteMenuItem = async (id)=>{
    return await db('menu_items').where({ id }).del();
}

const getAllCategoriesByOwner = async (id,limit,offset)=>{
const result = await db('restaurants as rs')
  .select(
    'rs.id as restaurant_id', 
    'rs.name as restaurant_name',
    'ct.id as categories_id',
    'ct.name',
    'ct.description',
    'ct.active',
    db.raw('COUNT(*) OVER() as total_count')
  )
  .innerJoin('categories as ct', 'rs.id', 'ct.restaurant_id')
  .where('rs.owner_id', id).orderBy('ct.id','desc')
  .limit(limit)
  .offset(offset)  

  return result;
}


const getAllMenuItemByOwner = async (id,limit,offset)=>{
const result = await db('restaurants as rs')
  .select(
    'rs.id as restaurant_id', 
    'rs.name as restaurant_name',
    'ct.id as categories_id',
    'ct.name as categories_name',
    'mt.id as menuitem_id',
    'mt.name as menuitem_name',
    'mt.description as menuitem_description',
    'mt.price as menuitem_price',
    'mt.active as menuitem_active',
    'mt.isveg as menuitem_isveg',
    db.raw('COUNT(*) OVER() as total_count')

  )
  .innerJoin('categories as ct', 'rs.id', 'ct.restaurant_id')
  .innerJoin('menu_items as mt', 'mt.category_id', 'ct.id')
  .where('rs.owner_id', id).orderBy('mt.id','desc')
  .limit(limit)
  .offset(offset);
  return result;
}


const getAllMenuDetails = async (restaurant_id,owner_id)=>{
const result = await db('restaurants as r')
  .select(
    'r.id as restaurant_id',
    'r.name as restaurant_name',
    'c.id as category_id',
    'c.name as category_name',
    'm.id as menuitem_id',
    'm.name as menuitem_name',
    'm.price as menuprice',
    'm.isveg as menuisveg'
  )
  .innerJoin('categories as c', 'r.id', 'c.restaurant_id')
  .innerJoin('menu_items as m', 'c.id', 'm.category_id')
  .where('r.owner_id', owner_id)
  .andWhere('r.id', restaurant_id)
  .andWhere('c.active',true)
  .andWhere('m.active',true);
  return result;
}

const getAllRestaurantByOwnerId = async (owner_id)=> {
  
return await db('restaurants').select('id','name','address','phone','is_active')
      .where({ owner_id:owner_id})
      .andWhere('is_delete',false)
      .orderBy('id','desc')
} 

module.exports = {
  getUserByEmail,
  createUser,
  createRestaurant,
  getRestaurantByIdActive,
  updateRestaurantById,
  deleteRestaurantById,
  createCategories,
  getCategoriesByRestId,
  updateCategoriesById,
  deleteCategoriesById,
  createMenuItem,
  getMenuItemById,
  updateMenuItem,
  deleteMenuItem,
  getRestaurantByOwnerId,
  getAllCategoriesByOwner,
  getAllMenuItemByOwner,
  getAllMenuDetails,
  getAllRestaurantByOwnerId
};
