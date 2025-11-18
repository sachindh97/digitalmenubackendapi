const qryService = require('../common/queries');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
require('dotenv').config();



module.exports.register = async (req,res)=>{
const {email, password } = req.body;
  try {
    const existingUser = await qryService.getUserByEmail(email);
    if (existingUser) {
      return res.status(400).json({ error: 'Email already exists' });
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const [newUser] = await qryService.createUser(email,hashedPassword);
    res.status(201).json({ message: 'User registered', user:newUser, status:true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Registration failed', status:false });
  }
}


module.exports.login = async (req,res)=>{
  const { email, password } = req.body;
  try {
    const user = await qryService.getUserByEmail(email);
    if (!user) return res.status(400).json({ error: 'Invalid email or password' });

    const validPass = await bcrypt.compare(password, user.password_hash);
    if (!validPass) return res.status(400).json({ error: 'Invalid email or password' });

    const token = jwt.sign({ id: user.id, email: user.email }, process.env.JWT_SECRET, { expiresIn: '1d' });

    res.json({ message: 'Login successful', token,status:true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Login failed',status:false });
  }
}

