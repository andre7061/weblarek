import { IProduct, ProductsResponse, IOrder, IOrderResult } from '../../types';
import { Api } from './Api';

export class WebLarekApi {
  constructor(private api: Api) {}

  async getProductList(): Promise<IProduct[]> {
    const response = await this.api.get<ProductsResponse>('/product/');
    return response.items;
  }

  async createOrder(order: IOrder): Promise<IOrderResult> {
    const orderData = {
      payment: order.payment,
      email: order.email,
      phone: order.phone,
      address: order.address,
      total: order.total,
      items: order.items,
    };

    
    return this.api.post<IOrderResult>('/order', orderData, 'POST');
  }
}
