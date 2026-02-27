const User = require("./user.model");

const createUser = async (data) => {
  const existingUser = await User.findOne({ email: data.email });
  if (existingUser) {
    throw new Error("Email already exists");
  }

  const user = await User.create(data);
  return user;
};

const getAllUsers = async () => {
  return await User.find();
};

module.exports = {
  createUser,
  getAllUsers,
};