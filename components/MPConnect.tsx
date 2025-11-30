import React, { useState } from 'react';
import { CreditCard, CheckCircle, AlertTriangle, Loader2 } from 'lucide-react';
import { Transaction, TransactionType, Category } from '../types';

interface Props {
  onImport: (transactions: Transaction[]) => void;
  onClose: () => void;
}

export const MPConnect: React.FC<Props> = ({ onImport, onClose }) => {
  const [status, setStatus] = useState<'IDLE' | 'CONNECTING' | 'SUCCESS'>('IDLE');

  const handleConnect = () => {
    setStatus('CONNECTING');
    
    // Simulate API delay
    setTimeout(() => {
      const mockTransactions: Transaction[] = [
        {
          id: `mp-${Date.now()}-1`,
          amount: 1500.00,
          description: 'Supermercado Dia',
          date: new Date().toISOString(),
          type: TransactionType.EXPENSE,
          category: Category.FOOD,
          source: 'MERCADO_PAGO'
        },
        {
          id: `mp-${Date.now()}-2`,
          amount: 45000.00,
          description: 'Transferencia Recibida',
          date: new Date(Date.now() - 86400000).toISOString(),
          type: TransactionType.INCOME,
          category: Category.SALARY,
          source: 'MERCADO_PAGO'
        },
        {
          id: `mp-${Date.now()}-3`,
          amount: 850.00,
          description: 'Spotify Premium',
          date: new Date(Date.now() - 172800000).toISOString(),
          type: TransactionType.EXPENSE,
          category: Category.ENTERTAINMENT,
          source: 'MERCADO_PAGO'
        }
      ];
      
      onImport(mockTransactions);
      setStatus('SUCCESS');
    }, 2000);
  };

  if (status === 'SUCCESS') {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
        <div className="bg-white rounded-2xl p-8 max-w-sm w-full text-center shadow-2xl animate-in fade-in zoom-in duration-300">
          <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
            <CheckCircle className="text-green-600" size={32} />
          </div>
          <h2 className="text-xl font-bold text-slate-800 mb-2">¡Conexión Exitosa!</h2>
          <p className="text-slate-600 mb-6">Se han importado tus últimos movimientos de Mercado Pago.</p>
          <button 
            onClick={onClose}
            className="w-full bg-slate-900 text-white py-3 rounded-xl font-semibold hover:bg-slate-800 transition-colors"
          >
            Continuar
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
      <div className="bg-white rounded-2xl max-w-md w-full shadow-2xl overflow-hidden">
        <div className="bg-[#009ee3] p-6 text-white text-center">
          <CreditCard className="mx-auto mb-3" size={40} />
          <h2 className="text-xl font-bold">Conectar Mercado Pago</h2>
          <p className="text-blue-100 text-sm mt-1">Sincroniza tus gastos automáticamente</p>
        </div>
        
        <div className="p-6">
          <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mb-6 flex items-start">
            <AlertTriangle className="text-amber-600 shrink-0 mt-0.5 mr-3" size={18} />
            <p className="text-xs text-amber-800 text-left">
              <strong>Nota de Desarrollo:</strong> Esta es una simulación. En una aplicación real, esto redirigiría al portal OAuth seguro de Mercado Pago. Aquí generaremos datos de prueba.
            </p>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 border rounded-lg">
              <span className="text-sm font-medium text-slate-700">Permisos solicitados</span>
              <span className="text-xs text-slate-500">Lectura de historial</span>
            </div>
            
            <button
              onClick={handleConnect}
              disabled={status === 'CONNECTING'}
              className="w-full bg-[#009ee3] hover:bg-[#008bc7] text-white font-bold py-3 px-4 rounded-xl flex items-center justify-center transition-all disabled:opacity-70"
            >
              {status === 'CONNECTING' ? (
                <>
                  <Loader2 className="animate-spin mr-2" /> Conectando...
                </>
              ) : (
                'Autorizar Conexión'
              )}
            </button>
            
            <button
              onClick={onClose}
              disabled={status === 'CONNECTING'}
              className="w-full text-slate-500 hover:text-slate-800 text-sm font-medium py-2"
            >
              Cancelar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};