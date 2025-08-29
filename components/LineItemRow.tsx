
import React from 'react';
import { LineItem } from '../types';
import { TrashIcon } from './icons/TrashIcon';

interface LineItemRowProps {
  item: LineItem;
  onItemChange: (id: number, field: keyof LineItem, value: string | number) => void;
  onRemoveItem: (id: number) => void;
}

const LineItemRow: React.FC<LineItemRowProps> = ({ item, onItemChange, onRemoveItem }) => {
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type } = e.target;
    onItemChange(item.id, name as keyof LineItem, type === 'number' ? parseFloat(value) || 0 : value);
  };

  return (
    <div className="grid grid-cols-12 gap-2 items-center">
      <input
        type="text"
        name="description"
        value={item.description}
        onChange={handleInputChange}
        placeholder="Item description"
        className="col-span-6 w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
      />
      <input
        type="number"
        name="quantity"
        value={item.quantity}
        onChange={handleInputChange}
        className="col-span-2 w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
        min="0"
      />
      <input
        type="number"
        name="price"
        value={item.price}
        onChange={handleInputChange}
        className="col-span-2 w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
        min="0"
      />
      <div className="col-span-1 text-right text-gray-600">
        ${(item.quantity * item.price).toFixed(2)}
      </div>
      <div className="col-span-1 flex justify-end">
        <button onClick={() => onRemoveItem(item.id)} className="text-gray-400 hover:text-red-600">
          <TrashIcon className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};

export default LineItemRow;
