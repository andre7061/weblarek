import { ICardAction, IProduct } from '../../../types';
import { ensureElement } from '../../../utils/utils';

import { Card } from './Card';

interface ICardBasketData extends Partial<IProduct> {
  index: number;
}

export class CardBasket extends Card<ICardBasketData> {
  protected spanElementIndex: HTMLElement;
  protected titleElement: HTMLElement;
  protected buttonElement: HTMLElement;

  constructor(container: HTMLElement, actions?: ICardAction) {
    super(container);

    this.spanElementIndex = ensureElement(
      '.basket__item-index',
      this.container,
    );
    this.titleElement = ensureElement('.card__price', this.container);
    this.buttonElement = ensureElement('.basket__item-delete', this.container);
    if (actions) {
      this.buttonElement.addEventListener('click', actions.onClick);
    }
  }
  set index(num: number) {
    this.spanElementIndex.textContent = String(num);
  }
  set title(value: string) {
    this.titleElement.textContent = value;
  }

  render(data?: ICardBasketData): HTMLElement {
    if (data?.index !== undefined) this.index = data.index;
    if (data?.title !== undefined) this.title = data.title;
    return super.render(data);
  }
}
