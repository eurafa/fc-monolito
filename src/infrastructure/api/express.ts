import express, { Express } from "express";
import { Sequelize } from "sequelize-typescript";
import { ClientModel } from "../../modules/client-adm/repository/client.model";
import InvoiceModel from "../../modules/invoice/repository/invoice.model";
import InvoiceItemModel from "../../modules/invoice/repository/invoice-item.model";
import TransactionModel from "../../modules/payment/repository/transaction.model";
import { ProductModel } from "../../modules/product-adm/repository/product.model";
import OrderModel from "../../modules/checkout/repository/order.model";
import OrderClientModel from "../../modules/checkout/repository/order-client.model";
import OrderProductModel from "../../modules/checkout/repository/order-product.model";
import { clientRoute } from "./routes/client.route";
import { productRoute } from "./routes/product.route";
import { checkoutRoute } from "./routes/checkout.route";
import { invoiceRoute } from "./routes/invoice.route";

export const app: Express = express();
app.use(express.json());
app.use("/clients", clientRoute);
app.use("/products", productRoute);
app.use("/checkout", checkoutRoute);
app.use("/invoice", invoiceRoute);
app.use("/invoices", invoiceRoute);

export let sequelize: Sequelize;

export async function setupDb() {
  if (sequelize) {
    return sequelize;
  }
  sequelize = new Sequelize({
    dialect: "sqlite",
    storage: ":memory:",
    logging: false,
  });

  await sequelize.addModels([
    ClientModel,
    ProductModel,
    TransactionModel,
    InvoiceModel,
    InvoiceItemModel,
    OrderModel,
    OrderClientModel,
    OrderProductModel,
  ]);
  await sequelize.sync();
  return sequelize;
}

setupDb();
