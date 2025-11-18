const jwt = require('jsonwebtoken');

module.exports = function(req,res,next){
    const token = req.headers['authorization']?.split(' ')[1];
    if(!token){
        return res.status(401).json({ message: 'Access Denied. No Token Provided.' });
    }
     try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded; // attaches user info from token
        next();
    } catch (err) {
        return res.status(401).json({ message: 'Invalid Token' });
    }
}