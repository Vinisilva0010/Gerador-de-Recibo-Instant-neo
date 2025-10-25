import React, { useRef } from 'react';
import { ReceiptData } from '../types';
import { Logo } from './Logo';
import { QRCodeSVG } from 'qrcode.react';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import { Download, Printer, ArrowLeft } from 'lucide-react';

// For easier customization of branding, you can change the accent color here.
const ACCENT_COLOR = 'indigo';

interface ReceiptPreviewProps {
  data: ReceiptData;
  onBack: () => void;
}

const ReceiptPreview: React.FC<ReceiptPreviewProps> = ({ data, onBack }) => {
  const receiptRef = useRef<HTMLDivElement>(null);

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(value);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString + 'T00:00:00');
    return new Intl.DateTimeFormat('pt-BR').format(date);
  };
  
  const handleDownloadPdf = async () => {
    const receiptElement = receiptRef.current;
    if (!receiptElement) return;

    const canvas = await html2canvas(receiptElement, { scale: 2 });
    const imgData = canvas.toDataURL('image/png');
    
    // PDF A4 dimensions in mm: 210 x 297
    const pdf = new jsPDF('p', 'mm', 'a4');
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
    
    pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
    pdf.save(`recibo-zanvexis-${data.date}.pdf`);
  };

  const handlePrint = () => {
    window.print();
  };
  
  const qrCodeValue = JSON.stringify({
    payer: data.payerName,
    recipient: data.recipientName,
    amount: formatCurrency(data.amount),
    date: data.date,
    desc: data.description.substring(0, 50) + '...'
  });

  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white p-6 sm:p-10 rounded-lg shadow-lg border border-gray-200 text-gray-800" id="print-area" ref={receiptRef}>
        <header className="flex justify-between items-start pb-6 border-b-2 border-gray-200">
          <div className="flex items-center gap-4">
            <Logo className={`h-12 w-12 text-${ACCENT_COLOR}-600`} />
            <div>
              <h2 className="text-2xl font-bold text-gray-800">{data.companyName}</h2>
              <p className="text-sm text-gray-500">Recibo de Pagamento</p>
            </div>
          </div>
          <div className="text-right">
            <h3 className="text-3xl font-bold text-gray-900">RECIBO</h3>
            <p className="text-lg font-semibold text-gray-600">{formatCurrency(data.amount)}</p>
          </div>
        </header>

        <main className="mt-8">
          <p className="text-lg leading-relaxed text-gray-700">
            Recebi(emos) de <strong className="font-semibold text-gray-900">{data.payerName}</strong> a importância de <strong className="font-semibold text-gray-900">{formatCurrency(data.amount)}</strong>, referente a <strong className="font-semibold text-gray-900">{data.description}</strong>.
          </p>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6 bg-gray-50 p-6 rounded-lg border">
            <div>
              <h4 className="text-sm font-semibold text-gray-500 uppercase tracking-wider">PAGO POR</h4>
              <p className="text-gray-800 mt-1">{data.payerName}</p>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-gray-500 uppercase tracking-wider">RECEBIDO POR</h4>
              <p className="text-gray-800 mt-1">{data.recipientName}</p>
            </div>
             <div>
              <h4 className="text-sm font-semibold text-gray-500 uppercase tracking-wider">DATA DO PAGAMENTO</h4>
              <p className="text-gray-800 mt-1">{formatDate(data.date)}</p>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-gray-500 uppercase tracking-wider">FORMA DE PAGAMENTO</h4>
              <p className="text-gray-800 mt-1">{data.paymentMethod}</p>
            </div>
          </div>

          {data.address && (
            <div className="mt-6">
              <h4 className="text-sm font-semibold text-gray-500 uppercase tracking-wider">Endereço/Contato</h4>
              <p className="text-gray-700 mt-1 whitespace-pre-wrap">{data.address}</p>
            </div>
          )}

          {data.notes && (
            <div className="mt-6">
              <h4 className="text-sm font-semibold text-gray-500 uppercase tracking-wider">Observações</h4>
              <p className="text-gray-700 mt-1 whitespace-pre-wrap">{data.notes}</p>
            </div>
          )}

          <div className="mt-12 flex flex-col sm:flex-row justify-between items-center gap-8">
            {data.addSignature && (
              <div className="w-full sm:w-1/2 text-center">
                <div className="border-t border-gray-400 pt-2">
                  <p className="text-sm font-medium">{data.recipientName}</p>
                  <p className="text-xs text-gray-500">Assinatura do Recebedor</p>
                </div>
              </div>
            )}
             <div className="flex-shrink-0">
               <QRCodeSVG value={qrCodeValue} size={100} bgColor="#ffffff" fgColor="#000000" level="L" />
             </div>
          </div>

        </main>
        <footer className="mt-10 pt-4 border-t text-center text-xs text-gray-400">
          Recibo gerado por {data.companyName}.
        </footer>
      </div>

      <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center print:hidden">
         <button onClick={onBack} className="flex items-center justify-center gap-2 font-medium text-gray-200 bg-slate-700 hover:bg-slate-600 rounded-lg px-6 py-3 transition duration-150">
           <ArrowLeft size={18} />
           Voltar e Editar
        </button>
        <button onClick={handlePrint} className={`flex items-center justify-center gap-2 font-medium text-${ACCENT_COLOR}-800 bg-${ACCENT_COLOR}-200 hover:bg-${ACCENT_COLOR}-300 rounded-lg px-6 py-3 transition duration-150`}>
           <Printer size={18} />
           Imprimir
        </button>
        <button onClick={handleDownloadPdf} className={`flex items-center justify-center gap-2 font-medium text-white bg-${ACCENT_COLOR}-600 hover:bg-${ACCENT_COLOR}-700 rounded-lg px-6 py-3 transition duration-150`}>
          <Download size={18} />
          Baixar PDF
        </button>
      </div>
    </div>
  );
};

export default ReceiptPreview;