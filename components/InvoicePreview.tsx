import React from 'react';
import { Invoice } from '../types';

interface InvoicePreviewProps {
  invoice: Invoice;
}

const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount);
};

const InvoicePreview: React.FC<InvoicePreviewProps> = ({ invoice }) => {
  return (
    <div className="font-sans text-gray-800">
      <header className="flex justify-between items-start pb-6 border-b-2 border-gray-200">
        <div className="flex items-start gap-6">
          {invoice.fromLogo && (
            <img src={invoice.fromLogo} alt="company logo" className="max-h-20 max-w-xs object-contain" />
          )}
          <div>
            <h1 className="text-3xl font-bold text-gray-900">{invoice.fromName}</h1>
            <p className="text-sm text-gray-500">{invoice.fromAddress}</p>
            <p className="text-sm text-gray-500">{invoice.fromEmail}</p>
            <p className="text-sm text-gray-500">{invoice.fromPhone}</p>
          </div>
        </div>
        <div className="text-right">
          <h2 className="text-4xl font-light uppercase text-gray-400 tracking-widest">Invoice</h2>
          <p className="text-sm font-semibold text-gray-600 mt-2"># {invoice.invoiceNumber}</p>
        </div>
      </header>

      <section className="grid grid-cols-2 gap-4 my-8">
        <div>
          <h3 className="text-sm font-semibold uppercase text-gray-500 tracking-wider mb-2">Bill To</h3>
          <p className="font-bold text-gray-700">{invoice.toName}</p>
          <p className="text-sm text-gray-600">{invoice.toAddress}</p>
          <p className="text-sm text-gray-600">{invoice.toEmail}</p>
        </div>
        <div className="text-right">
          <p className="flex justify-end gap-4"><strong className="font-normal text-gray-500">Date:</strong> <span>{invoice.date}</span></p>
          <p className="flex justify-end gap-4"><strong className="font-normal text-gray-500">Due Date:</strong> <span>{invoice.dueDate}</span></p>
        </div>
      </section>

      <section>
        <table className="w-full text-left">
          <thead>
            <tr className="bg-gray-100 text-sm font-semibold uppercase text-gray-600">
              <th className="p-3">Description</th>
              <th className="p-3 text-center">Qty</th>
              <th className="p-3 text-right">Unit Price</th>
              <th className="p-3 text-right">Total</th>
            </tr>
          </thead>
          <tbody>
            {invoice.items.map(item => (
              <tr key={item.id} className="border-b border-gray-100">
                <td className="p-3">{item.description}</td>
                <td className="p-3 text-center">{item.quantity}</td>
                <td className="p-3 text-right">{formatCurrency(item.price)}</td>
                <td className="p-3 text-right font-medium">{formatCurrency(item.quantity * item.price)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="flex justify-end mt-8">
        <div className="w-full max-w-xs space-y-2 text-gray-600">
          <div className="flex justify-between">
            <span>Subtotal</span>
            <span className="font-medium text-gray-800">{formatCurrency(invoice.subtotal)}</span>
          </div>
          <div className="flex justify-between">
            <span>Tax ({invoice.taxRate}%)</span>
            <span className="font-medium text-gray-800">{formatCurrency(invoice.taxAmount)}</span>
          </div>
          <div className="flex justify-between border-t-2 border-gray-200 pt-2 mt-2">
            <span className="font-bold text-lg text-gray-900">Total</span>
            <span className="font-bold text-lg text-gray-900">{formatCurrency(invoice.total)}</span>
          </div>
        </div>
      </section>

      <footer className="mt-12 pt-6 border-t border-gray-200">
        <h3 className="text-sm font-semibold uppercase text-gray-500 tracking-wider mb-2">Notes</h3>
        <p className="text-sm text-gray-600 whitespace-pre-wrap">{invoice.notes}</p>
      </footer>
    </div>
  );
};

export default InvoicePreview;
