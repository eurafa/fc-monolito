import express, { Request, Response } from "express";
import { v4 as uuidv4 } from "uuid";
import ProductAdmFacadeFactory from "../../../modules/product-adm/factory/facade.factory";
import { ProductModel } from "../../../modules/product-adm/repository/product.model";

export const productRoute = express.Router();

productRoute.post("/", async (req: Request, res: Response) => {
  const facade = ProductAdmFacadeFactory.create();
  try {
    const id = req.body.id || uuidv4();
    const input = {
      id,
      name: req.body.name,
      description: req.body.description,
      purchasePrice: req.body.purchasePrice,
      stock: req.body.stock,
    };

    await facade.addProduct(input);

    const salesPrice = req.body.salesPrice ?? req.body.purchasePrice;
    await ProductModel.update({ salesPrice }, { where: { id } });

    res.status(201).send({ ...input, salesPrice });
  } catch (err) {
    console.log(err);
    res.status(500).send(err);
  }
});
