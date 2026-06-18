const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

exports.register = async (req, res) => {
try {
const { name, email, password, address } = req.body;


const existingUser = await User.findByEmail(email);

if (existingUser) {
  return res.status(400).json({
    message: "Email already exists"
  });
}

const hashedPassword = await bcrypt.hash(password, 10);

await User.create(
  name,
  email,
  hashedPassword,
  address,
  "USER"
);

return res.status(201).json({
  message: "User registered successfully"
});


} catch (error) {
console.error(error);


return res.status(500).json({
  message: error.message
});


}
};

exports.login = async (req, res) => {
try {
const { email, password } = req.body;


const user = await User.findByEmail(email);

if (!user) {
  return res.status(400).json({
    message: "Invalid Email or Password"
  });
}

const isMatch = await bcrypt.compare(
  password,
  user.password
);

if (!isMatch) {
  return res.status(400).json({
    message: "Invalid Email or Password"
  });
}

const token = jwt.sign(
  {
    id: user.id,
    role: user.role
  },
  process.env.JWT_SECRET,
  {
    expiresIn: "1d"
  }
);

return res.status(200).json({
  message: "Login Successful",
  token: token,
  user: {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role
  }
});


} catch (error) {
console.error(error);


return res.status(500).json({
  message: error.message
});


}
};
