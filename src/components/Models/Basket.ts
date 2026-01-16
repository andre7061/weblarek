import { IProduct } from '../../types';
export class Basket {
  private products: IProduct[] = [];

  public addProduct(product: IProduct) {
    this.products.push(product);
  }
  public getProduct(): IProduct[] {
    return [...this.products];
  }
  public removeProduct(product: IProduct): void {
    this.products = this.products.filter((el) => el.id !== product.id);
  }
  public clearBasket(): void {
    this.products = [];
  }
  public getTotalPrice(): number {
    const num = this.products.reduce((prev, el) => {
      if (el.price) {
        prev += el.price;
      }
      return prev;
    }, 0);
    return num;
  }
  public getQuantityProducts(): number {
    return this.products.length;
  }
  public isAvailability(id: string): boolean {
    return this.products.some((el) => el.id === id);
  }
}
