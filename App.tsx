import React, { useState, useEffect } from 'react';
import { Dashboard } from './components/Dashboard';
import { Transaction, TransactionType, Category } from './types';
import { Plus, Wallet, LayoutGrid } from 'lucide-react';
import { MPConnect } from './components/MPConnect';
import { AIChat } from './components/AIChat';
import { autoCategorize } from './services/geminiService';

const App: React.FC = () => {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showMPModal, setShowMPModal] = useState(false);
  
  // New Transaction State
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [type, setType] = useState<TransactionType>(TransactionType.EXPENSE);
  const [category, setCategory] = useState<Category>(Category.OTHER);
  const [isAutoCategorizing, setIsAutoCategorizing] = useState(false);

  // Auto-categorize effect when description changes significantly
  useEffect(() => {
    const timer = setTimeout(async () => {
      if (description.length > 3 && !showMPModal) {
        setIsAutoCategorizing(true);
        const suggested = await autoCategorize(description);
        // Map string back to Enum if possible
        const enumKey = Object.keys(Category).find(key => Category[key as keyof typeof Category] === suggested);
        if (enumKey) {
            setCategory(Category[enumKey as keyof typeof Category]);
        }
        setIsAutoCategorizing(false);
      }
    }, 1000);
    return () => clearTimeout(timer);
  }, [description, showMPModal]);

  const handleAddTransaction = (e: React.FormEvent) => {
    e.preventDefault();
    if (!amount || !description) return;

    const newTransaction: Transaction = {
      id: Date.now().toString(),
      amount: parseFloat(amount),
      description,
      date: new Date().toISOString(),
      type,
      category,
      source: 'MANUAL'
    };

    setTransactions(prev => [newTransaction, ...prev]);
    setShowAddModal(false);
    setAmount('');
    setDescription('');
    setCategory(Category.OTHER);
  };

  const handleMPImport = (imported: Transaction[]) => {
    setTransactions(prev => [...imported, ...prev]); // Add to top
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 pb-20">
      {/* Navbar */}
      <nav className="bg-white border-b border-slate-200 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center gap-2">
              <div className="bg-indigo-600 p-2 rounded-lg text-white">
                <LayoutGrid size={20} />
              </div>
              <span className="font-bold text-xl tracking-tight">Finanzas Inteligentes</span>
            </div>
            <div className="flex items-center gap-3">
              <button 
                onClick={() => setShowMPModal(true)}
                className="hidden sm:flex items-center gap-2 px-4 py-2 text-sm font-medium text-[#009ee3] bg-blue-50 hover:bg-blue-100 rounded-full transition-colors"
              >
                <Wallet size={16} />
                Conectar Mercado Pago
              </button>
              <button 
                onClick={() => setShowAddModal(true)}
                className="flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white px-4 py-2 rounded-full text-sm font-medium transition-colors shadow-lg shadow-slate-900/20"
              >
                <Plus size={16} />
                <span className="hidden sm:inline">Nuevo Movimiento</span>
                <span className="sm:hidden">Nuevo</span>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Dashboard transactions={transactions} />
      </main>

      {/* Add Transaction Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
          <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl animate-in zoom-in-95 duration-200">
            <div className="p-6">
              <h2 className="text-xl font-bold mb-4 text-slate-800">Registrar Movimiento</h2>
              <form onSubmit={handleAddTransaction} className="space-y-4">
                
                {/* Type Toggle */}
                <div className="flex bg-slate-100 p-1 rounded-xl">
                  <button
                    type="button"
                    onClick={() => setType(TransactionType.INCOME)}
                    className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all ${type === TransactionType.INCOME ? 'bg-white text-emerald-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                  >
                    Ingreso
                  </button>
                  <button
                    type="button"
                    onClick={() => setType(TransactionType.EXPENSE)}
                    className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all ${type === TransactionType.EXPENSE ? 'bg-white text-rose-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                  >
                    Gasto
                  </button>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Monto</label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 font-bold">$</span>
                    <input
                      type="number"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      className="w-full pl-8 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:bg-white outline-none transition-all"
                      placeholder="0.00"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    Descripción 
                    {isAutoCategorizing && <span className="ml-2 text-xs text-indigo-500 animate-pulse">Categorizando con IA...</span>}
                  </label>
                  <input
                    type="text"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:bg-white outline-none transition-all"
                    placeholder="Ej: Cena en restaurante"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Categoría</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as Category)}
                    className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none appearance-none"
                  >
                    {Object.values(Category).map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>

                <div className="flex gap-3 pt-4">
                  <button
                    type="button"
                    onClick={() => setShowAddModal(false)}
                    className="flex-1 py-2.5 text-slate-600 font-medium hover:bg-slate-100 rounded-xl transition-colors"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    className="flex-1 py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-medium rounded-xl shadow-lg shadow-slate-900/20 transition-all"
                  >
                    Guardar
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* MP Modal */}
      {showMPModal && (
        <MPConnect onClose={() => setShowMPModal(false)} onImport={handleMPImport} />
      )}

      {/* AI Chat */}
      <AIChat transactions={transactions} />
    </div>
  );
};

export default App;