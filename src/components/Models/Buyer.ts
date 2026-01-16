import { IBuyer } from '../../types';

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
  public hasValidityEmail(): string | undefined {
    if (!this.buyerData.email) {
      return 'Укажите емэйл';
    }
  }
  public hasValidityAddress(): string | undefined {
    if (!this.buyerData.address) {
      return 'Укажите адресс';
    }
  }
  public hasValidityPhone(): string | undefined {
    if (!this.buyerData.phone) {
      return 'Укажите телефон';
    }
  }
  public hasValidityPayment(): string | undefined {
    if (!this.buyerData.payment) {
      return 'Не выбран вид оплаты';
    }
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
