import { ensureElement } from '../../../utils/utils';
import { EventEmitter } from '../../base/Events';
import { Form } from './Form';

export class Contact extends Form {
  protected emailInput: HTMLInputElement;
  protected phoneInput: HTMLInputElement;

  constructor(container: HTMLElement, events: EventEmitter) {
    super(container);

    this.submitButton.addEventListener('click', (e) => {
      e.preventDefault();
      events.emit('contact:submit');
    });

    this.emailInput = ensureElement(
      'input[name="email"]',
      this.container,
    ) as HTMLInputElement;

    this.phoneInput = ensureElement<HTMLInputElement>(
      'input[name="phone"]',
      this.container,
    );

    this.emailInput.addEventListener('input', (e) => {
      const input = e.target as HTMLInputElement;
      events.emit('contact:email', { email: input.value });
    });

    this.phoneInput.addEventListener('input', (e) => {
      const input = e.target as HTMLInputElement;
      events.emit('contact:phone', { phone: input.value });
    });
  }

  set email(value: string) {
    this.emailInput.value = value;
  }

  set phone(value: string) {
    this.phoneInput.value = value;
  }
}
