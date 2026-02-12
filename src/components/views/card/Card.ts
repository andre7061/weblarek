import { TCard } from '../../../types';
import { ensureElement } from '../../../utils/utils';
import { Component } from '../../base/Component';

export abstract class Card<T extends TCard> extends Component<T> {
  protected titleElement: HTMLElement;
  protected priceElement: HTMLElement;

  constructor(container: HTMLElement) {
    super(container);
    this.titleElement = ensureElement('.card__title', this.container);
    this.priceElement = ensureElement('.card__price', this.container);
  }

  set title(textTitle: string) {
    this.titleElement.textContent = textTitle;
  }
  set price(textPrice: string | null) {
    textPrice !== null
      ? (this.priceElement.textContent = textPrice + ' синапсов')
      : (this.priceElement.textContent = 'Бесценно');
  }
  render(data?: Partial<T> | undefined): HTMLElement {
    data?.title !== undefined && (this.title = data.title);
    if (data?.price !== undefined) {
      this.price !== null ? (this.price = String(data.price)) : null;
    }
    return super.render(data);
  }
}
