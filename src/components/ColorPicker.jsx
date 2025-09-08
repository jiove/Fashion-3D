import { HexColorPicker } from 'react-colorful';
import { useState } from 'react';

export function ColorPicker({ label, color, onChange }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative">
      <label className="block text-sm font-medium text-gray-700 mb-2">
        {label}
      </label>
      <div className="flex items-center space-x-2">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="w-12 h-12 rounded-lg border-2 border-gray-300 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          style={{ backgroundColor: color }}
        />
        <span className="text-sm text-gray-600">{color}</span>
      </div>
      
      {isOpen && (
        <div className="absolute z-10 mt-2">
          <div className="fixed inset-0" onClick={() => setIsOpen(false)} />
          <div className="relative bg-white rounded-lg shadow-xl p-3">
            <HexColorPicker color={color} onChange={onChange} />
          </div>
        </div>
      )}
    </div>
  );
}