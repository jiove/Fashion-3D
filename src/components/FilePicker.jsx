import { useRef } from 'react';

export function FilePicker({ label, accept = "image/*", onChange, value }) {
  const inputRef = useRef();

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        onChange(event.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleClear = () => {
    onChange(null);
    if (inputRef.current) {
      inputRef.current.value = '';
    }
  };

  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-gray-700">
        {label}
      </label>
      
      <div className="flex items-center space-x-2">
        <input
          ref={inputRef}
          type="file"
          accept={accept}
          onChange={handleFileChange}
          className="hidden"
          id={`file-${label}`}
        />
        
        <label
          htmlFor={`file-${label}`}
          className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 cursor-pointer transition-colors"
        >
          Choose File
        </label>
        
        {value && (
          <button
            onClick={handleClear}
            className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
          >
            Clear
          </button>
        )}
      </div>
      
      {value && (
        <div className="mt-2 p-2 bg-gray-100 rounded-lg">
          <img 
            src={value} 
            alt="Preview" 
            className="max-w-full h-24 object-contain mx-auto"
          />
        </div>
      )}
    </div>
  );
}