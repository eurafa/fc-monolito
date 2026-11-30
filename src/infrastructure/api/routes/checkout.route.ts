import express, { Request, Response } from "express";
import CheckoutFacadeFactory from "../../../modules/checkout/factory/checkout.facade.factory";

export const checkoutRoute = express.Router();

checkoutRoute.post("/", async (req: Request, res: Response) => {
  const facade = CheckoutFacadeFactory.create();
  try {
    const products = req.body.products || req.body.items || [];
    const input = {
      clientId: req.body.clientId,
      products: products.map((p: any) => ({
        productId: p.productId || p.id,
      })),
    };

    const output = await facade.placeOrder(input);
    res.status(200).send(output);
  } catch (err) {
    console.log(err);
    res.status(500).send(err);
  }
});
