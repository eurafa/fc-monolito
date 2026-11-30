import Address from "../../@shared/domain/value-object/address";
import Id from "../../@shared/domain/value-object/id.value-object";
import Client from "../domain/client.entity";
import Order from "../domain/order.entity";
import Product from "../domain/product.entity";
import CheckoutGateway from "../gateway/checkout.gateway";
import OrderClientModel from "./order-client.model";
import OrderModel from "./order.model";
import OrderProductModel from "./order-product.model";

export default class CheckoutRepository implements CheckoutGateway {
  async addOrder(order: Order): Promise<void> {
    await OrderClientModel.findOrCreate({
      where: { id: order.client.id.id },
      defaults: {
        id: order.client.id.id,
        name: order.client.name,
        email: order.client.email,
        street: order.client.address.street,
        number: order.client.address.number,
        complement: order.client.address.complement,
        city: order.client.address.city,
        state: order.client.address.state,
        zipCode: order.client.address.zipCode,
        createdAt: order.createdAt,
        updatedAt: order.updatedAt,
      },
    });

    await OrderModel.create({
      id: order.id.id,
      status: order.status,
      total: order.total,
      clientId: order.client.id.id,
      createdAt: order.createdAt,
      updatedAt: order.updatedAt,
    });

    for (const product of order.products) {
      await OrderProductModel.create({
        id: product.id.id,
        orderId: order.id.id,
        name: product.name,
        description: product.description,
        salesPrice: product.salesPrice,
      });
    }
  }

  async findOrder(id: string): Promise<Order | null> {
    const order = await OrderModel.findOne({
      where: { id },
      include: [OrderClientModel, OrderProductModel],
    });

    if (!order) {
      return null;
    }

    const client = new Client({
      id: new Id(order.client.id),
      name: order.client.name,
      email: order.client.email,
      address: new Address(
        order.client.street,
        order.client.number,
        order.client.complement,
        order.client.city,
        order.client.state,
        order.client.zipCode
      ),
    });

    const products = order.products.map(
      (p) =>
        new Product({
          id: new Id(p.id),
          name: p.name,
          description: p.description,
          salesPrice: p.salesPrice,
        })
    );

    return new Order({
      id: new Id(order.id),
      client,
      products,
      status: order.status,
      createdAt: order.createdAt,
      updatedAt: order.updatedAt,
    });
  }
}
