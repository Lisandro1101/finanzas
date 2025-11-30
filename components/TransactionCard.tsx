import React from 'react';
import { Transaction, TransactionType } from '../types';
import { ArrowUpCircle, ArrowDownCircle, CreditCard, ShoppingBag, Coffee, Home, Activity } from 'lucide-react';
import { CATEGORY_COLORS } from '../constants';

interface Props {
  transaction: Transaction;
}

const getIcon = (category: string) => {
  switch (category) {
    case 'Alimentación': return <Coffee size={18} />;
    case 'Vivienda': return <Home size={18} />;
    case 'Salud': return <Activity size={18} />;
    case 'Compras': return <ShoppingBag size={18} />;
    case 'Mercado Pago': return <CreditCard size={18} />;
    default: return <CreditCard size={18} />;
  }
};

export const TransactionCard: React.FC<Props> = ({ transaction }) => {
  const isIncome = transaction.type === TransactionType.INCOME;
  const color = CATEGORY_COLORS[transaction.category] || '#94a3b8';

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-5 mb-4 break-inside-avoid hover:shadow-md transition-shadow duration-200">
      <div className="flex justify-between items-start mb-3">
        <div 
          className="p-2 rounded-full text-white"
          style={{ backgroundColor: color }}
        >
          {getIcon(transaction.category)}
        </div>
        <span className={`flex items-center text-sm font-medium ${isIncome ? 'text-emerald-600' : 'text-rose-600'}`}>
          {isIncome ? <ArrowUpCircle size={16} className="mr-1" /> : <ArrowDownCircle size={16} className="mr-1" />}
          {isIncome ? '+' : '-'}${Math.abs(transaction.amount).toFixed(2)}
        </span>
      </div>
      
      <h3 className="font-semibold text-slate-800 text-lg leading-tight mb-1">{transaction.description}</h3>
      <div className="flex justify-between items-center text-xs text-slate-500 mt-3">
        <span className="bg-slate-100 px-2 py-1 rounded-md">{transaction.category}</span>
        <span>{new Date(transaction.date).toLocaleDateString()}</span>
      </div>
      {transaction.source === 'MERCADO_PAGO' && (
        <div className="mt-3 pt-3 border-t border-slate-100 flex items-center text-xs text-[#009ee3] font-medium">
          <CreditCard size={12} className="mr-1" />
          Mercado Pago
        </div>
      )}
    </div>
  );
};