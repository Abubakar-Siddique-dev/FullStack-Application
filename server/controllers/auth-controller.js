const user = require("../models/user-model");
const bcrypt = require("bcryptjs");

const home = async (req, res) => {
  try {
    res.status(200).send("welcome to the mern stak using controllers");
  } catch (error) {
    console.log(error);
  }
};

//* user registration  logic

const register = async (req, res) => {
  try {
    console.log(req.body);
    const { username, email, phone, password } = req.body;

    const userExist = await user.findOne({ email });

    if (userExist) {
      return res.status(400).json("Email already exists");
    }

    // Hash the password
    // const saltRound = await bcrypt.genSalt(10);
    const saltRound = 10;
    const hashe_Password = await bcrypt.hash(password, saltRound);

    // Create a new user
    const userCreated = await user.create({
      username,
      email,
      phone,
      password: hashe_Password,
    });

    res.status(201).json({
      msg: "registered successfully",
      token: await userCreated.generateToken(),
      userId: userCreated._id.toString(),
    });
  } catch (error) {
    res.status(500).json("internal server error");
  }
};

//* user login logic

const login = async (req, res,next) => {
  try {
    const { email, password } = req.body;
    const userExist = await user.findOne({ email });
    console.log(userExist); // Check if user exists
    if (!userExist) {
      return res.status(400).json({ message: "User not found" });
    }

    // Check if password matches
    // const isPasswordValid = await bcrypt.compare(password, userExist.password);
    const isPasswordValid = await userExist.comparePassword(password);

    if (isPasswordValid) {
      // Generate token
      const token = await userExist.generateToken();
      res.status(200).json({
        msg: "Login successful",
        token: await userExist.generateToken(),
        userId: userExist._id.toString(),
      });
    } else {
      res.status(401).json({ message: "Invalid email or password" });
    }
  } catch (error) {
    // res.status(500).json("internal server error");
    next(error);
  }
};
module.exports = { home, register, login };
