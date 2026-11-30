import { BelongsTo, Column, ForeignKey, HasMany, Model, PrimaryKey, Table } from "sequelize-typescript";
import OrderProductModel from "./order-product.model";
import OrderClientModel from "./order-client.model";

@Table({
  tableName: "orders",
  timestamps: false,
})
export default class OrderModel extends Model {
  @PrimaryKey
  @Column({ allowNull: false })
  id: string;

  @Column({ allowNull: false })
  status: string;

  @Column({ allowNull: false })
  total: number;

  @ForeignKey(() => OrderClientModel)
  @Column({ allowNull: false, field: "client_id" })
  clientId: string;

  @BelongsTo(() => OrderClientModel)
  client: OrderClientModel;

  @HasMany(() => OrderProductModel)
  products: OrderProductModel[];

  @Column({ allowNull: false, field: "created_at" })
  createdAt: Date;

  @Column({ allowNull: false, field: "updated_at" })
  updatedAt: Date;
}
