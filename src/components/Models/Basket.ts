import { IProduct } from '../../types';
import { EventEmitter } from '../base/Events';
export class Basket {
  private products: IProduct[] = [];
  events: EventEmitter;
  constructor(events: EventEmitter) {
    this.events = events;
  }

  public addProduct(product: IProduct) {
    this.products.push(product);

    this.events.emit('basket:changed', this.products);
  }
  public getProduct(): IProduct[] {
    return [...this.products];
  }
  public removeProduct(product: IProduct): void {
    this.products = this.products.filter((el) => el.id !== product.id);
    this.events.emit('basket:changed', this.products);
  }
  public clearBasket(): void {
    this.products = [];
    this.events.emit('basket:changed', this.products);
  }
  public getTotalPrice(): number {
    return this.products.reduce(
      (total, product) => total + (product.price || 0),
      0,
    );
  }
  public getQuantityProducts(): number {
    return this.products.length;
  }
  public isAvailable(id: string): boolean {
    return this.products.some((el) => el.id === id);
  }
    
}
