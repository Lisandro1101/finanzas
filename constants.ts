import { Category } from './types';

export const COLORS = {
  primary: '#009ee3', // Mercado Pago Blue-ish
  secondary: '#2d3748',
  success: '#10b981',
  danger: '#ef4444',
  warning: '#f59e0b',
  bg: '#f8fafc',
  card: '#ffffff'
};

// Map categories to colors for charts
export const CATEGORY_COLORS: Record<Category, string> = {
  [Category.FOOD]: '#f97316',
  [Category.TRANSPORT]: '#3b82f6',
  [Category.HOUSING]: '#6366f1',
  [Category.SALARY]: '#10b981',
  [Category.ENTERTAINMENT]: '#ec4899',
  [Category.HEALTH]: '#ef4444',
  [Category.SHOPPING]: '#8b5cf6',
  [Category.SERVICES]: '#64748b',
  [Category.MERCADO_PAGO]: '#009ee3',
  [Category.OTHER]: '#94a3b8'
};