const userService = require("./user.service");

const resolvers = {
    // in wich we can fetch data only based on key 
  Query: {
    getAllUsers: async () => {
      try {
        return await userService.getAllUsers();
      } catch (error) {
        throw new Error(error.message);
      }
    },
  },
// in which can insert , update , delete all operations 
  Mutation: {
    createUser: async (_, args) => {
      try {
        return await userService.createUser(args);
      } catch (error) {
        throw new Error(error.message);
      }
    },
  },
};

module.exports = resolvers;