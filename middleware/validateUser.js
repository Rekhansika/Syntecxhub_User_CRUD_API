const validateUser = (req,res,next) => {
    const {name, email, age } = req.body;
    if(!name || !email || !age){
        return res.status(400).json({
            success: false,
            message: "All fields are required" ,
        });
    }
    next();
}

module.exports = validateUser;