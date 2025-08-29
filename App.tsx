import React, { useState, useEffect, useCallback } from 'react';
import { Invoice, LineItem } from './types';
import InvoiceForm from './components/InvoiceForm';
import InvoicePreview from './components/InvoicePreview';
import { generateLineItems, generatePaymentTerms } from './services/geminiService';
import { SparklesIcon } from './components/icons/SparklesIcon';

const App: React.FC = () => {
  const [invoice, setInvoice] = useState<Invoice>({
    fromName: 'Your Company',
    fromAddress: '123 Main St, Anytown, USA',
    fromEmail: 'your.email@company.com',
    fromPhone: '555-123-4567',
    fromLogo: null,
    toName: 'Client Company',
    toAddress: '456 Oak Ave, Otherville, USA',
    toEmail: 'client.email@example.com',
    invoiceNumber: 'INV-001',
    date: new Date().toISOString().split('T')[0],
    dueDate: new Date(new Date().setDate(new Date().getDate() + 30)).toISOString().split('T')[0],
    items: [
      { id: Date.now(), description: 'Web Design Services', quantity: 1, price: 2000 },
    ],
    notes: 'Payment is due within 30 days. Thank you for your business!',
    taxRate: 8,
    subtotal: 0,
    taxAmount: 0,
    total: 0,
  });

  const [aiDescription, setAiDescription] = useState<string>('');
  const [isGeneratingItems, setIsGeneratingItems] = useState<boolean>(false);
  const [isGeneratingTerms, setIsGeneratingTerms] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const calculateTotals = useCallback(() => {
    const subtotal = invoice.items.reduce((acc, item) => acc + item.quantity * item.price, 0);
    const taxAmount = (subtotal * invoice.taxRate) / 100;
    const total = subtotal + taxAmount;
    setInvoice(prev => ({ ...prev, subtotal, taxAmount, total }));
  }, [invoice.items, invoice.taxRate]);

  useEffect(() => {
    calculateTotals();
  }, [calculateTotals]);

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    setInvoice(prev => ({
      ...prev,
      [name]: type === 'number' ? parseFloat(value) || 0 : value,
    }));
  };
  
  const handleLogoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      if (e.target.files && e.target.files[0]) {
        const file = e.target.files[0];
        const reader = new FileReader();
        reader.onloadend = () => {
          setInvoice(prev => ({
            ...prev,
            fromLogo: reader.result as string,
          }));
        };
        reader.readAsDataURL(file);
      }
    };

  const handleItemChange = (id: number, field: keyof LineItem, value: string | number) => {
    setInvoice(prev => ({
      ...prev,
      items: prev.items.map(item =>
        item.id === id ? { ...item, [field]: value } : item
      ),
    }));
  };

  const addItem = () => {
    setInvoice(prev => ({
      ...prev,
      items: [
        ...prev.items,
        { id: Date.now(), description: '', quantity: 1, price: 0 },
      ],
    }));
  };

  const removeItem = (id: number) => {
    setInvoice(prev => ({
      ...prev,
      items: prev.items.filter(item => item.id !== id),
    }));
  };

  const handleGenerateItems = async () => {
    if (!aiDescription) {
      setError('Please provide a description of the services rendered.');
      return;
    }
    setIsGeneratingItems(true);
    setError(null);
    try {
      const generatedItems = await generateLineItems(aiDescription);
      const newItems: LineItem[] = generatedItems.map(item => ({
        ...item,
        id: Date.now() + Math.random(), // Ensure unique ID
      }));
      setInvoice(prev => ({...prev, items: newItems}));
    } catch (e) {
      setError(e instanceof Error ? `Failed to generate items: ${e.message}` : 'An unknown error occurred.');
    } finally {
      setIsGeneratingItems(false);
    }
  };

  const handleGenerateTerms = async () => {
    setIsGeneratingTerms(true);
    setError(null);
    try {
      const terms = await generatePaymentTerms();
      setInvoice(prev => ({...prev, notes: terms}));
    } catch (e) {
      setError(e instanceof Error ? `Failed to generate terms: ${e.message}` : 'An unknown error occurred.');
    } finally {
      setIsGeneratingTerms(false);
    }
  };
  
  const handlePrint = () => {
    window.print();
  };


  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      <header className="bg-white shadow-sm no-print">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <SparklesIcon className="w-8 h-8 text-indigo-600"/>
            <h1 className="text-2xl font-bold text-gray-900">AI Invoice Generator</h1>
          </div>
          <button
            onClick={handlePrint}
            className="bg-indigo-600 text-white font-semibold py-2 px-4 rounded-lg shadow-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition-colors duration-200"
          >
            Print / Save PDF
          </button>
        </div>
      </header>
      <main className="container mx-auto p-4 sm:p-6 lg:p-8 grid grid-cols-1 lg:grid-cols-2 lg:gap-8">
        <div className="no-print">
          <InvoiceForm
            invoice={invoice}
            onFormChange={handleFormChange}
            onLogoChange={handleLogoChange}
            onItemChange={handleItemChange}
            onAddItem={addItem}
            onRemoveItem={removeItem}
            aiDescription={aiDescription}
            onAiDescriptionChange={setAiDescription}
            onGenerateItems={handleGenerateItems}
            onGenerateTerms={handleGenerateTerms}
            isGeneratingItems={isGeneratingItems}
            isGeneratingTerms={isGeneratingTerms}
            error={error}
          />
        </div>
        <div id="invoice-preview-wrapper" className="mt-8 lg:mt-0 bg-white rounded-lg shadow-lg p-8 transform scale-90 lg:scale-100 origin-top">
          <InvoicePreview invoice={invoice} />
        </div>
      </main>
    </div>
  );
};

export default App;
