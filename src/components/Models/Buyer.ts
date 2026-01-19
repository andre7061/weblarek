import { IBuyer, IBuyerValidationErrors } from '../../types';

export class Buyer {
  private buyerData: IBuyer = {
    payment: 'card',
    address: '',
    email: '',
    phone: '',
  };
  public setBuyerAddress(str: string): void {
    this.buyerData.address = str;
  }
  public setBuyerEmail(str: string): void {
    this.buyerData.email = str;
  }
  public setBuyerPhone(str: string): void {
    this.buyerData.phone = str;
  }
  public setBuyerPayment(payment: 'card' | 'cash'): void {
    this.buyerData.payment = payment;
  }
  public getBuyerData(): IBuyer {
    return this.buyerData;
  }
  public hasValidityEmail(): string | '' {
    return !this.buyerData.email || this.buyerData.email.trim() === ''
      ? 'Укажите емэйл'
      : '';
  }
  public hasValidityAddress(): string | '' {
    return !this.buyerData.address || this.buyerData.address.trim() === ''
      ? 'Укажите адрес'
      : '';
  }
  public hasValidityPhone(): string | '' {
    return !this.buyerData.phone || this.buyerData.phone.trim() === ''
      ? 'Укажите телефон'
      : '';
  }
  public hasValidityPayment(): string | '' {
    return !this.buyerData.payment ? 'Не выбран вид оплаты' : '';
  }

  public hasValidityAll(): IBuyerValidationErrors {
    const errors: IBuyerValidationErrors = {};

    const emailError = this.hasValidityEmail();
    if (emailError) {
      errors.email = emailError;
    }

    const addressError = this.hasValidityAddress();
    if (addressError) {
      errors.address = addressError;
    }

    const phoneError = this.hasValidityPhone();
    if (phoneError) {
      errors.phone = phoneError;
    }

    const paymentError = this.hasValidityPayment();
    if (paymentError) {
      errors.payment = paymentError;
    }

    return errors;
  }
  public clearBuyerData(): void {
    this.buyerData = {
      payment: 'card',
      address: '',
      email: '',
      phone: '',
    };
  }
}
