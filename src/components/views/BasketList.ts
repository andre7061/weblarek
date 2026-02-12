import { ensureElement } from '../../utils/utils';
import { Component } from '../base/Component';
import { IEvents } from '../base/Events';

interface IBasket {
  total: number;
  catalog?: HTMLElement[];
  isDisabled?: boolean;
}

export class BasketList extends Component<IBasket> {
  protected basketButton: HTMLButtonElement;
  protected totalElement: HTMLElement;
  protected content: HTMLElement;
  constructor(
    protected events: IEvents,
    container: HTMLElement,
  ) {
    super(container);
    this.basketButton = ensureElement(
      '.basket__button',
      this.container,
    ) as HTMLButtonElement;
    this.totalElement = ensureElement('.basket__price', this.container);
    this.content = ensureElement('.basket__list', this.container);
    this.basketButton.addEventListener('click', () => {
      events.emit('basket:order');
    });
  }

  set total(num: number) {
    this.totalElement.textContent = String(num) + ' синапсов';
  }
  set catalog(elements: HTMLElement[]) {
    this.content.innerHTML = '';
    elements.forEach((item) => this.content.append(item));
  }
  set buttonDisabled(state: boolean) {
    this.basketButton.disabled = state;
  }
  render(data?: Partial<IBasket>): HTMLElement {
    if (data) {
      data.total !== undefined && (this.total = data.total);
      data.catalog && (this.catalog = data.catalog);
      data.isDisabled !== undefined && (this.buttonDisabled = data.isDisabled);
    }
    return super.render(data);
  }
}
