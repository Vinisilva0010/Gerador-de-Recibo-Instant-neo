import React, { useState, useCallback } from 'react';
import { ReceiptData, PaymentMethod } from './types';
import Header from './components/Header';
import ReceiptForm from './components/ReceiptForm';
import ReceiptPreview from './components/ReceiptPreview';

const App: React.FC = () => {
  const [receiptData, setReceiptData] = useState<ReceiptData | null>(null);

  const handleGenerateReceipt = useCallback((data: ReceiptData) => {
    setReceiptData(data);
  }, []);

  const handleGoBack = useCallback(() => {
    setReceiptData(null);
  }, []);
  
  const getInitialData = (): ReceiptData => ({
    companyName: '',
    payerName: '',
    recipientName: '',
    description: '',
    amount: 0,
    date: new Date().toISOString().split('T')[0],
    address: '',
    paymentMethod: PaymentMethod.PIX,
    addSignature: true,
    notes: '',
  });

  return (
    <div className="min-h-screen bg-slate-900 font-sans text-gray-200">
      <Header />
      <main className="container mx-auto p-4 sm:p-6 lg:p-8">
        {!receiptData ? (
          <ReceiptForm 
            onGenerate={handleGenerateReceipt} 
            initialData={getInitialData()} 
          />
        ) : (
          <ReceiptPreview data={receiptData} onBack={handleGoBack} />
        )}
      </main>
      <footer className="text-center py-6 text-sm text-gray-400 print:hidden">
        Zanvexis - Simplicidade e Elegância em Recibos
      </footer>
    </div>
  );
};

export default App;