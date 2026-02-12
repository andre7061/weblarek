export type ApiPostMethods = 'POST' | 'PUT' | 'DELETE';

export type TCard = Partial<IProduct>;
export type TCardCatalog = Pick<IProduct, 'image' | 'category'>;

export interface ICardAction {
  onClick: (event: MouseEvent) => void;
}

export interface IApi {
  get<T extends object>(uri: string): Promise<T>;
  post<T extends object>(
    uri: string,
    data: object,
    method?: ApiPostMethods,
  ): Promise<T>;
}

export interface IProduct {
  id: string;
  description: string;
  image: string;
  title: string;
  category: string;
  price: number | null;
}

export interface IBuyer {
  payment: 'card' | 'cash' | '';
  address: string;
  email: string;
  phone: string;
}

export interface IBuyerValidationErrors {
  email?: string;
  address?: string;
  phone?: string;
  payment?: string;
}

export type ProductsResponse = {
  items: IProduct[];
  total?: number;
  categories?: string[];
};

export interface IOrder extends IBuyer {
  total: number;
  items: string[];
}

export interface IOrderResult {
  id: string;
  total: number;
}
