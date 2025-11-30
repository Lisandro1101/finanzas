import React, { useState } from 'react';
import { X, Target, Calendar, Plus, Trash2, CheckCircle2 } from 'lucide-react';
import { BillReminder } from '../types';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  budget: number;
  onSaveBudget: (amount: number) => void;
  bills: BillReminder[];
  onAddBill: (bill: BillReminder) => void;
  onDeleteBill: (id: string) => void;
  onToggleBillPaid: (id: string) => void;
}

export const SettingsModal: React.FC<Props> = ({
  isOpen,
  onClose,
  budget,
  onSaveBudget,
  bills,
  onAddBill,
  onDeleteBill,
  onToggleBillPaid
}) => {
  const [activeTab, setActiveTab] = useState<'budget' | 'bills'>('budget');
  const [localBudget, setLocalBudget] = useState(budget.toString());
  
  // New Bill State
  const [newBillTitle, setNewBillTitle] = useState('');
  const [newBillAmount, setNewBillAmount] = useState('');
  const [newBillDate, setNewBillDate] = useState('');

  if (!isOpen) return null;

  const handleSaveBudget = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveBudget(parseFloat(localBudget) || 0);
    // Optional feedback could go here
  };

  const handleAddBill = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newBillTitle || !newBillAmount || !newBillDate) return;

    onAddBill({
      id: Date.now().toString(),
      title: newBillTitle,
      amount: parseFloat(newBillAmount),
      dueDate: newBillDate,
      isPaid: false
    });

    setNewBillTitle('');
    setNewBillAmount('');
    setNewBillDate('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
      <div className="bg-white rounded-2xl w-full max-w-lg shadow-2xl h-[600px] flex flex-col animate-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="p-4 border-b border-slate-100 flex justify-between items-center">
          <h2 className="text-lg font-bold text-slate-800">Configuración</h2>
          <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
            <X size={20} className="text-slate-500" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-slate-100">
          <button
            onClick={() => setActiveTab('budget')}
            className={`flex-1 py-3 text-sm font-medium transition-colors border-b-2 ${
              activeTab === 'budget' ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-slate-500 hover:text-slate-700'
            }`}
          >
            <div className="flex items-center justify-center gap-2">
              <Target size={16} /> Presupuesto
            </div>
          </button>
          <button
            onClick={() => setActiveTab('bills')}
            className={`flex-1 py-3 text-sm font-medium transition-colors border-b-2 ${
              activeTab === 'bills' ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-slate-500 hover:text-slate-700'
            }`}
          >
            <div className="flex items-center justify-center gap-2">
              <Calendar size={16} /> Recordatorios
            </div>
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          {activeTab === 'budget' && (
            <div className="space-y-6">
              <div className="bg-blue-50 border border-blue-100 p-4 rounded-xl">
                <p className="text-sm text-blue-700">
                  Establece un límite de gastos mensual. Te avisaremos cuando te acerques al 80% o excedas el límite.
                </p>
              </div>
              <form onSubmit={handleSaveBudget} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Límite Mensual</label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 font-bold">$</span>
                    <input
                      type="number"
                      value={localBudget}
                      onChange={(e) => setLocalBudget(e.target.value)}
                      className="w-full pl-8 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:bg-white outline-none transition-all text-lg font-medium"
                      placeholder="50000"
                    />
                  </div>
                </div>
                <button
                  type="submit"
                  className="w-full bg-slate-900 hover:bg-slate-800 text-white font-medium py-3 rounded-xl transition-colors"
                >
                  Guardar Presupuesto
                </button>
              </form>
            </div>
          )}

          {activeTab === 'bills' && (
            <div className="space-y-6">
               <div className="bg-indigo-50 border border-indigo-100 p-4 rounded-xl">
                <p className="text-sm text-indigo-700">
                  Agrega tus facturas recurrentes. Te notificaremos 3 días antes del vencimiento.
                </p>
              </div>

              {/* Add Bill Form */}
              <form onSubmit={handleAddBill} className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-3">
                <h3 className="text-sm font-bold text-slate-700">Nuevo Recordatorio</h3>
                <div className="grid grid-cols-2 gap-3">
                  <input
                    type="text"
                    placeholder="Ej: Internet"
                    value={newBillTitle}
                    onChange={(e) => setNewBillTitle(e.target.value)}
                    className="col-span-2 px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                    required
                  />
                  <input
                    type="number"
                    placeholder="Monto"
                    value={newBillAmount}
                    onChange={(e) => setNewBillAmount(e.target.value)}
                    className="px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                    required
                  />
                  <input
                    type="date"
                    value={newBillDate}
                    onChange={(e) => setNewBillDate(e.target.value)}
                    className="px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                    required
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium py-2 rounded-lg flex items-center justify-center gap-1 transition-colors"
                >
                  <Plus size={14} /> Agregar
                </button>
              </form>

              {/* Bills List */}
              <div className="space-y-3">
                <h3 className="text-sm font-bold text-slate-700">Próximos Vencimientos</h3>
                {bills.length === 0 ? (
                  <p className="text-sm text-slate-400 italic text-center py-4">No hay recordatorios configurados.</p>
                ) : (
                  bills.map(bill => (
                    <div key={bill.id} className={`flex items-center justify-between p-3 rounded-xl border ${bill.isPaid ? 'bg-emerald-50 border-emerald-100' : 'bg-white border-slate-200'}`}>
                      <div className="flex-1">
                        <p className={`font-medium text-sm ${bill.isPaid ? 'text-emerald-700 line-through' : 'text-slate-800'}`}>
                          {bill.title}
                        </p>
                        <p className="text-xs text-slate-500">
                          Vence: {new Date(bill.dueDate).toLocaleDateString()} • <span className="font-semibold">${bill.amount}</span>
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                         <button
                          onClick={() => onToggleBillPaid(bill.id)}
                          className={`p-1.5 rounded-full transition-colors ${bill.isPaid ? 'text-emerald-600 bg-emerald-100' : 'text-slate-300 hover:text-emerald-500 hover:bg-emerald-50'}`}
                          title={bill.isPaid ? "Marcar como no pagado" : "Marcar como pagado"}
                        >
                          <CheckCircle2 size={18} />
                        </button>
                        <button
                          onClick={() => onDeleteBill(bill.id)}
                          className="p-1.5 text-slate-300 hover:text-rose-500 hover:bg-rose-50 rounded-full transition-colors"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};