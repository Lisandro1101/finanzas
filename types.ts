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

export interface BillReminder {
  id: string;
  title: string;
  amount: number;
  dueDate: string; // ISO date string
  isPaid: boolean;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'WARNING' | 'INFO' | 'CRITICAL';
  read: boolean;
  date: string;
}