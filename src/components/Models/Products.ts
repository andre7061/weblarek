import { IProduct } from '../../types';
export class Products {
  private cards: IProduct[] = [];
  private card: Partial<IProduct> = {};

  public setItems(items: IProduct[]): void {
    this.cards = items;
  }
  public getItems(): IProduct[] {
    return [...this.cards];
  }
  public getCard(id: string): IProduct | undefined {
    return this.cards.find((el) => el.id === id);
  }
  public setSaveProduct(product: IProduct): void {
    this.card = product;
  }
  public getSaveProduct(): Partial<IProduct> {
    return this.card;
  }
}
