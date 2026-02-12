import { ensureElement } from '../../utils/utils';
import { Component } from '../base/Component';
import { EventEmitter } from '../base/Events';

export class Success extends Component<any> {
  protected totalElement: HTMLElement;
  protected buttonElement: HTMLButtonElement;
  constructor(
    container: HTMLElement,
    protected events: EventEmitter,
  ) {
    super(container);
    this.totalElement = ensureElement(
      '.order-success__description',
      this.container,
    );
    this.buttonElement = ensureElement(
      '.order-success__close',
      this.container,
    ) as HTMLButtonElement;
    this.buttonElement.addEventListener('click', () => {
      events.emit('success:close');
    });
  }
  set title(num: number) {
    this.totalElement.textContent = `Списано ${num} синапсов`;
  }
}
