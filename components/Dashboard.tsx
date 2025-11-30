import React, { useMemo } from 'react';
import { Transaction, TransactionType } from '../types';
import { TransactionCard } from './TransactionCard';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { CATEGORY_COLORS } from '../constants';

interface Props {
  transactions: Transaction[];
}

export const Dashboard: React.FC<Props> = ({ transactions }) => {
  
  const { totalIncome, totalExpense, balance } = useMemo(() => {
    let income = 0;
    let expense = 0;
    transactions.forEach(t => {
      if (t.type === TransactionType.INCOME) income += t.amount;
      else expense += t.amount;
    });
    return { totalIncome: income, totalExpense: expense, balance: income - expense };
  }, [transactions]);

  const expenseData = useMemo(() => {
    const map: Record<string, number> = {};
    transactions
      .filter(t => t.type === TransactionType.EXPENSE)
      .forEach(t => {
        map[t.category] = (map[t.category] || 0) + t.amount;
      });
    return Object.keys(map).map(k => ({ name: k, value: map[k] }));
  }, [transactions]);

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-emerald-50 border border-emerald-100 p-6 rounded-2xl">
          <p className="text-emerald-600 text-sm font-medium mb-1">Ingresos Totales</p>
          <p className="text-3xl font-bold text-emerald-700">${totalIncome.toFixed(2)}</p>
        </div>
        <div className="bg-rose-50 border border-rose-100 p-6 rounded-2xl">
          <p className="text-rose-600 text-sm font-medium mb-1">Gastos Totales</p>
          <p className="text-3xl font-bold text-rose-700">${totalExpense.toFixed(2)}</p>
        </div>
        <div className={`p-6 rounded-2xl border ${balance >= 0 ? 'bg-blue-50 border-blue-100' : 'bg-orange-50 border-orange-100'}`}>
          <p className={`${balance >= 0 ? 'text-blue-600' : 'text-orange-600'} text-sm font-medium mb-1`}>Balance Actual</p>
          <p className={`${balance >= 0 ? 'text-blue-700' : 'text-orange-700'} text-3xl font-bold`}>${balance.toFixed(2)}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Masonry Layout of Transactions */}
        <div className="lg:col-span-2">
          <h2 className="text-xl font-bold text-slate-800 mb-4 flex items-center">
            Movimientos Recientes
          </h2>
          {transactions.length === 0 ? (
            <div className="text-center py-12 bg-white rounded-xl border border-dashed border-slate-300">
              <p className="text-slate-500">No hay transacciones registradas.</p>
            </div>
          ) : (
            // Pure CSS Masonry using Tailwind columns
            <div className="columns-1 md:columns-2 gap-4 space-y-4">
              {transactions.map(t => (
                <TransactionCard key={t.id} transaction={t} />
              ))}
            </div>
          )}
        </div>

        {/* Right: Charts */}
        <div className="lg:col-span-1">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 sticky top-6">
            <h2 className="text-lg font-bold text-slate-800 mb-4">Distribución de Gastos</h2>
            <div className="h-64 w-full">
              {expenseData.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={expenseData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {expenseData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={CATEGORY_COLORS[entry.name as keyof typeof CATEGORY_COLORS] || '#ccc'} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(value: number) => `$${value.toFixed(2)}`} />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              ) : (
                <div className="h-full flex items-center justify-center text-slate-400 text-sm">
                  Sin datos de gastos
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};