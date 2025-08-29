import React from 'react';
import { Invoice, LineItem } from '../types';
import LineItemRow from './LineItemRow';
import { SparklesIcon } from './icons/SparklesIcon';
import { PlusIcon } from './icons/PlusIcon';

interface InvoiceFormProps {
  invoice: Invoice;
  onFormChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  onLogoChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onItemChange: (id: number, field: keyof LineItem, value: string | number) => void;
  onAddItem: () => void;
  onRemoveItem: (id: number) => void;
  aiDescription: string;
  onAiDescriptionChange: (value: string) => void;
  onGenerateItems: () => void;
  onGenerateTerms: () => void;
  isGeneratingItems: boolean;
  isGeneratingTerms: boolean;
  error: string | null;
}

const FormSection: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <div className="bg-white p-6 rounded-lg shadow-md mb-6">
    <h3 className="text-xl font-semibold text-gray-800 border-b border-gray-200 pb-3 mb-4">{title}</h3>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {children}
    </div>
  </div>
);

const FormInput: React.FC<{ label: string; name: string; value: string | number; onChange: (e: React.ChangeEvent<HTMLInputElement>) => void; type?: string; placeholder?: string, className?: string }> = ({ label, name, value, onChange, type = 'text', placeholder, className }) => (
  <div className={className}>
    <label htmlFor={name} className="block text-sm font-medium text-gray-600 mb-1">{label}</label>
    <input
      type={type}
      id={name}
      name={name}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
    />
  </div>
);

const InvoiceForm: React.FC<InvoiceFormProps> = ({
  invoice, onFormChange, onLogoChange, onItemChange, onAddItem, onRemoveItem,
  aiDescription, onAiDescriptionChange, onGenerateItems, onGenerateTerms,
  isGeneratingItems, isGeneratingTerms, error
}) => {
  return (
    <div className="space-y-6">
      <div className="bg-indigo-50 border-l-4 border-indigo-500 p-6 rounded-lg shadow-md">
        <div className="flex items-start gap-4">
          <SparklesIcon className="w-8 h-8 text-indigo-600 flex-shrink-0 mt-1"/>
          <div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">AI Assistant</h3>
            <p className="text-gray-600 mb-4">Describe the work you did, and let AI generate professional line items for you.</p>
            {error && <p className="text-sm text-red-600 bg-red-100 p-2 rounded-md mb-4">{error}</p>}
            <textarea
              value={aiDescription}
              onChange={(e) => onAiDescriptionChange(e.target.value)}
              placeholder="e.g., 'Built a 5-page marketing website with a contact form and basic SEO setup.'"
              className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm mb-3"
              rows={3}
            />
            <button
              onClick={onGenerateItems}
              disabled={isGeneratingItems}
              className="w-full bg-indigo-600 text-white font-semibold py-2 px-4 rounded-lg shadow-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition-all duration-200 disabled:bg-indigo-300 flex items-center justify-center gap-2"
            >
              {isGeneratingItems ? 'Generating...' : 'Generate Line Items'}
            </button>
          </div>
        </div>
      </div>
      
      <FormSection title="From">
         <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-600 mb-1">Company Logo</label>
            <div className="mt-1 flex items-center gap-4">
                {invoice.fromLogo ? (
                    <img src={invoice.fromLogo} alt="company logo" className="h-16 w-16 object-contain rounded-md bg-gray-100 p-1 border" />
                ) : (
                    <div className="h-16 w-16 bg-gray-100 rounded-md flex items-center justify-center text-gray-400 text-xs text-center border">
                        Preview
                    </div>
                )}
                <div>
                    <label htmlFor="logo-upload" className="cursor-pointer bg-white py-2 px-3 border border-gray-300 rounded-md shadow-sm text-sm leading-4 font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
                        <span>Upload File</span>
                        <input id="logo-upload" name="logo-upload" type="file" className="sr-only" onChange={onLogoChange} accept="image/*" />
                    </label>
                    <p className="text-xs text-gray-500 mt-2">PNG, JPG, GIF up to 1MB</p>
                </div>
            </div>
        </div>
        <FormInput label="Company Name" name="fromName" value={invoice.fromName} onChange={onFormChange} className="md:col-span-2"/>
        <FormInput label="Email" name="fromEmail" value={invoice.fromEmail} onChange={onFormChange} type="email" />
        <FormInput label="Phone" name="fromPhone" value={invoice.fromPhone} onChange={onFormChange} />
        <FormInput label="Address" name="fromAddress" value={invoice.fromAddress} onChange={onFormChange} className="md:col-span-2"/>
      </FormSection>
      
      <FormSection title="To">
        <FormInput label="Client Name" name="toName" value={invoice.toName} onChange={onFormChange} />
        <FormInput label="Client Email" name="toEmail" value={invoice.toEmail} onChange={onFormChange} type="email"/>
        <FormInput label="Client Address" name="toAddress" value={invoice.toAddress} onChange={onFormChange} className="md:col-span-2"/>
      </FormSection>

      <FormSection title="Invoice Details">
        <FormInput label="Invoice Number" name="invoiceNumber" value={invoice.invoiceNumber} onChange={onFormChange} />
        <FormInput label="Date" name="date" value={invoice.date} onChange={onFormChange} type="date" />
        <FormInput label="Due Date" name="dueDate" value={invoice.dueDate} onChange={onFormChange} type="date" />
      </FormSection>

      <div className="bg-white p-6 rounded-lg shadow-md">
        <h3 className="text-xl font-semibold text-gray-800 border-b border-gray-200 pb-3 mb-4">Items</h3>
        <div className="space-y-4">
          {invoice.items.map((item) => (
            <LineItemRow key={item.id} item={item} onItemChange={onItemChange} onRemoveItem={onRemoveItem} />
          ))}
        </div>
        <button
          onClick={onAddItem}
          className="mt-4 flex items-center gap-2 text-indigo-600 font-semibold hover:text-indigo-800 transition-colors"
        >
          <PlusIcon className="w-5 h-5"/>
          Add Item
        </button>
      </div>

       <div className="bg-white p-6 rounded-lg shadow-md">
         <h3 className="text-xl font-semibold text-gray-800 border-b border-gray-200 pb-3 mb-4">Notes & Tax</h3>
         <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-2">
                <label htmlFor="notes" className="block text-sm font-medium text-gray-600 mb-1">Notes / Terms</label>
                <textarea
                    id="notes"
                    name="notes"
                    value={invoice.notes}
                    onChange={onFormChange}
                    rows={4}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                />
                 <button
                    onClick={onGenerateTerms}
                    disabled={isGeneratingTerms}
                    className="mt-2 text-sm text-indigo-600 font-semibold hover:text-indigo-800 disabled:text-indigo-300 flex items-center gap-1"
                  >
                    <SparklesIcon className="w-4 h-4" />
                    {isGeneratingTerms ? 'Generating...' : 'Generate with AI'}
                </button>
            </div>
            <div>
                <label htmlFor="taxRate" className="block text-sm font-medium text-gray-600 mb-1">Tax Rate (%)</label>
                <input
                    type="number"
                    id="taxRate"
                    name="taxRate"
                    value={invoice.taxRate}
                    onChange={onFormChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                />
            </div>
         </div>
       </div>

    </div>
  );
};

export default InvoiceForm;
