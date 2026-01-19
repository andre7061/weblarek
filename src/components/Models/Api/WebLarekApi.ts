import {
  IProduct,
  ProductsResponse,
  IOrder,
  IOrderResult,
} from '../../../types';
import { Api } from './../../base/Api';

export class WebLarekApi {
  constructor(private api: Api) {}

  async getProductList(): Promise<IProduct[]> {
    const response = await this.api.get<ProductsResponse>('/product/');
    return response.items;
  }

  async createOrder(order: IOrder): Promise<IOrderResult> {
    return this.api.post<IOrderResult>('/order', order, 'POST');
  }
}
