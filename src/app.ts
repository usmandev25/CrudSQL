import express from "express";
import productRouter from "./modules/product/product.route"

const buildServer = () => {
  const app = express();
  app.use(express.json());

  app.use("/", productRouter)

  return app;
};

export default buildServer;
