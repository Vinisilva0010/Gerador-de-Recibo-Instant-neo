import React, { useState, useCallback } from 'react';
import { ReceiptData, PaymentMethod } from '../types';
import CurrencyInput from './CurrencyInput';
import { FileText } from 'lucide-react';

// For easier customization of branding, you can change the accent color here.
// Ex: 'indigo', 'purple', 'green', etc.
const ACCENT_COLOR = 'indigo';

interface ReceiptFormProps {
  onGenerate: (data: ReceiptData) => void;
  initialData: ReceiptData;
}

const ReceiptForm: React.FC<ReceiptFormProps> = ({ onGenerate, initialData }) => {
  const [formData, setFormData] = useState<ReceiptData>(initialData);

  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    const isCheckbox = type === 'checkbox';
    const checked = (e.target as HTMLInputElement).checked;
    
    setFormData(prev => ({
      ...prev,
      [name]: isCheckbox ? checked : value,
    }));
  }, []);

  const handleAmountChange = useCallback((amountInCents: number) => {
    setFormData(prev => ({ ...prev, amount: amountInCents / 100 }));
  }, []);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onGenerate(formData);
  };

  return (
    <div className="max-w-4xl mx-auto bg-slate-800 p-6 sm:p-8 rounded-lg shadow-lg border border-slate-700">
      <h2 className="text-2xl font-bold text-gray-100 mb-6 border-b border-slate-600 pb-4">Detalhes do Recibo</h2>
      <form onSubmit={handleSubmit} className="space-y-6">
        
        <div>
          <label htmlFor="companyName" className="block text-sm font-medium text-gray-300 mb-1">Nome da Empresa/Emissor</label>
          <input type="text" id="companyName" name="companyName" value={formData.companyName} onChange={handleChange} required className="w-full px-4 py-2 bg-slate-700 border border-slate-600 text-white rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 transition duration-150" placeholder="Ex: Sua Empresa LTDA" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label htmlFor="payerName" className="block text-sm font-medium text-gray-300 mb-1">Nome do Pagador</label>
            <input type="text" id="payerName" name="payerName" value={formData.payerName} onChange={handleChange} required className="w-full px-4 py-2 bg-slate-700 border border-slate-600 text-white rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 transition duration-150" placeholder="Ex: João da Silva" />
          </div>
          <div>
            <label htmlFor="recipientName" className="block text-sm font-medium text-gray-300 mb-1">Nome do Recebedor</label>
            <input type="text" id="recipientName" name="recipientName" value={formData.recipientName} onChange={handleChange} required className="w-full px-4 py-2 bg-slate-700 border border-slate-600 text-white rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 transition duration-150" placeholder="Ex: Maria Souza" />
          </div>
        </div>

        <div>
          <label htmlFor="description" className="block text-sm font-medium text-gray-300 mb-1">Descrição</label>
          <textarea id="description" name="description" value={formData.description} onChange={handleChange} required rows={3} className="w-full px-4 py-2 bg-slate-700 border border-slate-600 text-white rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 transition duration-150" placeholder="Referente a serviços de consultoria..."></textarea>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
           <div>
            <label htmlFor="amount" className="block text-sm font-medium text-gray-300 mb-1">Valor (R$)</label>
            <CurrencyInput id="amount" name="amount" value={formData.amount * 100} onChange={handleAmountChange} />
          </div>
          <div>
            <label htmlFor="date" className="block text-sm font-medium text-gray-300 mb-1">Data</label>
            <input type="date" id="date" name="date" value={formData.date} onChange={handleChange} required className="w-full px-4 py-2 bg-slate-700 border border-slate-600 text-white rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 transition duration-150" />
          </div>
           <div>
            <label htmlFor="paymentMethod" className="block text-sm font-medium text-gray-300 mb-1">Forma de Pagamento</label>
            <select id="paymentMethod" name="paymentMethod" value={formData.paymentMethod} onChange={handleChange} className="w-full px-4 py-2 bg-slate-700 border border-slate-600 text-white rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 transition duration-150">
              {Object.values(PaymentMethod).map(method => (
                <option key={method} value={method}>{method}</option>
              ))}
            </select>
          </div>
        </div>
        
        <div>
          <label htmlFor="address" className="block text-sm font-medium text-gray-300 mb-1">Endereço/Contato (Opcional)</label>
          <textarea id="address" name="address" value={formData.address} onChange={handleChange} rows={2} className="w-full px-4 py-2 bg-slate-700 border border-slate-600 text-white rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 transition duration-150" placeholder="Rua das Flores, 123, São Paulo - SP"></textarea>
        </div>

        <div>
          <label htmlFor="notes" className="block text-sm font-medium text-gray-300 mb-1">Observações Adicionais (Opcional)</label>
          <textarea id="notes" name="notes" value={formData.notes} onChange={handleChange} rows={2} className="w-full px-4 py-2 bg-slate-700 border border-slate-600 text-white rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 transition duration-150" placeholder="Informações extras sobre o pagamento."></textarea>
        </div>

        <div className="flex items-center">
          <input type="checkbox" id="addSignature" name="addSignature" checked={formData.addSignature} onChange={handleChange} className={`h-4 w-4 text-${ACCENT_COLOR}-500 bg-slate-700 border-slate-600 rounded focus:ring-${ACCENT_COLOR}-600`} />
          <label htmlFor="addSignature" className="ml-2 block text-sm text-gray-200">Adicionar campo para assinatura</label>
        </div>

        <div className="pt-4 border-t border-slate-600">
          <button type="submit" className={`w-full flex items-center justify-center gap-2 text-lg font-semibold text-white bg-${ACCENT_COLOR}-600 hover:bg-${ACCENT_COLOR}-700 focus:ring-4 focus:ring-${ACCENT_COLOR}-400 rounded-lg px-6 py-3 transition duration-150`}>
            <FileText size={20} />
            Gerar Recibo
          </button>
          <p className="text-center text-xs text-gray-400 mt-3">Nenhum dado é salvo. O recibo é gerado em tempo real no seu navegador.</p>
        </div>
      </form>
    </div>
  );
};

export default ReceiptForm;