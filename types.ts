export enum TransactionType {
  INCOME = 'INCOME',
  EXPENSE = 'EXPENSE'
}

export enum Category {
  FOOD = 'Alimentación',
  TRANSPORT = 'Transporte',
  HOUSING = 'Vivienda',
  SALARY = 'Salario',
  ENTERTAINMENT = 'Entretenimiento',
  HEALTH = 'Salud',
  SHOPPING = 'Compras',
  SERVICES = 'Servicios',
  MERCADO_PAGO = 'Mercado Pago',
  OTHER = 'Otros'
}

export interface Transaction {
  id: string;
  amount: number;
  description: string;
  date: string; // ISO String
  type: TransactionType;
  category: Category;
  source?: 'MANUAL' | 'MERCADO_PAGO';
}

export interface ChartData {
  name: string;
  value: number;
}