import { IBuyer } from '../../types';
import { ensureAllElements, ensureElement } from '../../utils/utils';
import { Component } from '../base/Component';
import { EventEmitter } from '../base/Events';

type TOrder = Partial<IBuyer>;
export class Order extends Component<TOrder> {
  protected paymentButtons: HTMLButtonElement[];
  protected spanError: HTMLElement;
  protected addressInput: HTMLInputElement;
  protected buttonElement: HTMLButtonElement;
  constructor(
    container: HTMLElement,
    protected events: EventEmitter,
  ) {
    super(container);
    this.spanError = ensureElement('.form__errors', this.container);
    this.paymentButtons = ensureAllElements('.button_alt', this.container);
    this.buttonElement = ensureElement(
      '.order__button',
      this.container,
    ) as HTMLButtonElement;

    this.addressInput = ensureElement(
      '.form__input',
      this.container,
    ) as HTMLInputElement;

    this.buttonElement.addEventListener('click', (e) => {
      e.preventDefault();
      events.emit('order:submit');
    });

    this.addressInput.addEventListener('input', (e) => {
      const input = e.target as HTMLInputElement;
      events.emit('order:address', { address: input.value });
    });

    this.paymentButtons.forEach((btn) => {
      btn.addEventListener('click', (e) => {
        const target = e.target as HTMLButtonElement;
        events.emit('order:payment', {
          payment: target.name,
        });
      });
    });
  }

  set title(text: string) {
    this.spanError.textContent = text;
  }

  set payment(method: string) {
    this.paymentButtons.forEach((btn) => {
      const isActive = btn.name === method;
      btn.classList.toggle('button_alt-active', isActive);
    });
  }

  set address(value: string) {
    this.addressInput.value = value;
  }

  set disable(has: boolean) {
    this.buttonElement.disabled = has;
  }
}
