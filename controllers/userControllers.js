const asyncHandler = require("express-async-handler");
const bcrypt = require("bcrypt");
const User = require("../models/userModel");
const jwt = require("jsonwebtoken");

//@desc Register a user
//@route GET /api/users/register
//@access public
const registerUser = asyncHandler(async (req,res) => {
    const {username, email, password} = req.body;
    if(!username || !email || !password) {
        res.status(400);
        throw new Error("All Fields Are Required !");
    }
    const userAvailable = await User.findOne({ email });
    if(userAvailable) {
        res.status(400);
        throw new Error("Email already exists !");
    }

    //Hash password
    const hashedPassword = await bcrypt.hash(password, 10);
    console.log("Hashed password :", hashedPassword);

    const newUser = await User.create({
        username,
        email,
        password: hashedPassword,
    });
    if(newUser) {
        res.status(201).json({ _id: newUser.id, email: newUser.email });
    }else {
        res.status(400);
        throw new Error("User data is not valid");
    }
});

//@desc Login user
//@route GET /api/users/login
//@access public
const loginUser = asyncHandler(async (req,res) => {
    const {email, password} = req.body;
    if(!email || !password) {
        res.status(400);
        throw new Error("All Fields Are Required !");
    }
    const user = await User.findOne({ email });
    // compare the password with hashedpassword
    if(user && (await bcrypt.compare(password, user.password))) {
        const accessToken = jwt.sign(
            {
                user: {
                    username: user.username,
                    email: user.email,
                    id: user.id,
                },
            },
            process.env.ACCESS_TOKEN_SECRET,
            {
                expiresIn: "15m",
            }
        )
        res.status(200).json({ accessToken });
    }else {
        res.status(401);
        throw new Error("Email or password not valid");
    }
    res.status(200).json("login user");
});

//@desc Current user
//@route GET /api/users/current
//@access private
const currentUser = asyncHandler(async (req,res) => {
    res.status(200).json(req.user);
});

module.exports = {
    registerUser,
    loginUser,
    currentUser,
};
