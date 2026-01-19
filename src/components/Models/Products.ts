import { IProduct } from '../../types';
export class Products {
  private cards: IProduct[] = [];
  private card: IProduct | null = null;

  public setItems(items: IProduct[]): void {
    this.cards = items;
  }
  public getItems(): IProduct[] {
    return [...this.cards];
  }
  public getCardId(id: string): IProduct | undefined {
    return this.cards.find((el) => el.id === id);
  }
  public setSaveProduct(product: IProduct): void {
    this.card = product;
  }
  public getSaveProduct(): IProduct | null {
    return this.card;
  }
}
