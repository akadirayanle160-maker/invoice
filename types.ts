export interface LineItem {
  id: number;
  description: string;
  quantity: number;
  price: number;
}

export interface Invoice {
  fromName: string;
  fromAddress: string;
  fromEmail: string;
  fromPhone: string;
  fromLogo: string | null;
  toName: string;
  toAddress: string;
  toEmail: string;
  invoiceNumber: string;
  date: string;
  dueDate: string;
  items: LineItem[];
  notes: string;
  taxRate: number;
  subtotal: number;
  taxAmount: number;
  total: number;
}
