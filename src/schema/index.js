const userTypeDefs = require("../modules/user/user.schema");
const userResolvers = require("../modules/user/user.resolver");

module.exports = {
  typeDefs: [userTypeDefs],
  resolvers: [userResolvers],
};