require("dotenv").config();
const express = require("express");
const http = require("http");
const { ApolloServer } = require("@apollo/server");
const { ApolloServerPluginDrainHttpServer } = require("@apollo/server/plugin/drainHttpServer");
const { json } = require("body-parser");

const connectDB = require("./src/config/db");
const schema = require("./src/schema");

async function startServer() {
  await connectDB();

  const app = express();
  const httpServer = http.createServer(app);

  const server = new ApolloServer({
    typeDefs: schema.typeDefs,
    resolvers: schema.resolvers,
    plugins: [ApolloServerPluginDrainHttpServer({ httpServer })],
  });

  await server.start();

  // ✅ v5-compatible middleware
  app.use("/graphql", json(), async (req, res) => {
    try {
      const result = await server.executeOperation({
        query: req.body.query,
        variables: req.body.variables,
      });
      res.json(result);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });

  httpServer.listen(4000, () => {
    console.log("Server running on http://localhost:4000/graphql");
  });
}

startServer();