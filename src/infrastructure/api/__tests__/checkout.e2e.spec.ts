import request from "supertest";
import { app, sequelize, setupDb } from "../express";

describe("E2E test for checkout", () => {
  beforeEach(async () => {
    await setupDb();
    await sequelize.sync({ force: true });
  });

  afterAll(async () => {
    if (sequelize) {
      await sequelize.close();
    }
  });

  it("should place an order", async () => {
    const client = await request(app).post("/clients").send({
      name: "Client 1",
      email: "client@user.com",
      document: "12345678900",
      address: {
        street: "Street 1",
        number: "123",
        complement: "Apt 1",
        city: "City 1",
        state: "State 1",
        zipCode: "12345678",
      },
    });
    expect(client.status).toBe(201);
    const clientId = client.body.id;

    const product = await request(app).post("/products").send({
      name: "Product 1",
      description: "Product 1 description",
      purchasePrice: 100,
      salesPrice: 150,
      stock: 10,
    });
    expect(product.status).toBe(201);
    const productId = product.body.id;

    const checkout = await request(app).post("/checkout").send({
      clientId,
      products: [{ productId }],
    });

    expect(checkout.status).toBe(200);
    expect(checkout.body.id).toBeDefined();
    expect(checkout.body.invoiceId).toBeDefined();
    expect(checkout.body.status).toBe("approved");
    expect(checkout.body.total).toBe(150);
    expect(checkout.body.products).toEqual([{ productId }]);
  });

  it("should find an invoice after checkout", async () => {
    const client = await request(app).post("/clients").send({
      name: "Client 1",
      email: "client@user.com",
      document: "12345678900",
      address: {
        street: "Street 1",
        number: "123",
        complement: "Apt 1",
        city: "City 1",
        state: "State 1",
        zipCode: "12345678",
      },
    });
    const clientId = client.body.id;

    const product = await request(app).post("/products").send({
      name: "Product 1",
      description: "Product 1 description",
      purchasePrice: 100,
      salesPrice: 150,
      stock: 10,
    });
    const productId = product.body.id;

    const checkout = await request(app).post("/checkout").send({
      clientId,
      products: [{ productId }],
    });

    const invoiceId = checkout.body.invoiceId;
    const invoice = await request(app).get(`/invoice/${invoiceId}`).send();

    expect(invoice.status).toBe(200);
    expect(invoice.body.id).toBe(invoiceId);
    expect(invoice.body.name).toBe("Client 1");
    expect(invoice.body.document).toBe("12345678900");
    expect(invoice.body.address.street).toBe("Street 1");
    expect(invoice.body.items).toHaveLength(1);
    expect(invoice.body.items[0].name).toBe("Product 1");
    expect(invoice.body.items[0].price).toBe(150);
    expect(invoice.body.total).toBe(150);
  });
});
