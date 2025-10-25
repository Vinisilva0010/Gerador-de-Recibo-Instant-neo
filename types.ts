
export interface ReceiptData {
  companyName: string;
  payerName: string;
  recipientName: string;
  description: string;
  amount: number;
  date: string;
  address: string;
  paymentMethod: string;
  addSignature: boolean;
  notes: string;
}

export enum PaymentMethod {
  CASH = "Dinheiro",
  CREDIT_CARD = "Cartão de Crédito",
  DEBIT_CARD = "Cartão de Débito",
  PIX = "PIX",
  BANK_TRANSFER = "Transferência Bancária",
  OTHER = "Outro",
}
