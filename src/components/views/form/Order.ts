import { ensureAllElements, ensureElement } from '../../../utils/utils';
import { EventEmitter } from '../../base/Events';
import { Form } from './Form';

export class Order extends Form {
  protected paymentButtons: HTMLButtonElement[];

  protected addressInput: HTMLInputElement;

  constructor(
    container: HTMLElement,
    protected events: EventEmitter,
  ) {
    super(container);
    this.paymentButtons = ensureAllElements('.button_alt', this.container);

    this.addressInput = ensureElement(
      '.form__input',
      this.container,
    ) as HTMLInputElement;

    this.submitButton.addEventListener('click', (e) => {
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

  set payment(method: string) {
    this.paymentButtons.forEach((btn) => {
      const isActive = btn.name === method;
      btn.classList.toggle('button_alt-active', isActive);
    });
  }

  set address(value: string) {
    this.addressInput.value = value;
  }
}
