import React, { useState, useEffect } from 'react';

interface CurrencyInputProps {
  value: number;
  onChange: (value: number) => void;
  id: string;
  name: string;
}

const formatCurrency = (value: number): string => {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value);
};

const parseCurrency = (value: string): number => {
  const numberString = value.replace(/[R$\s.]/g, '').replace(',', '.');
  return parseFloat(numberString) || 0;
};

const CurrencyInput: React.FC<CurrencyInputProps> = ({ value, onChange, id, name }) => {
  const [displayValue, setDisplayValue] = useState(formatCurrency(value / 100));

  useEffect(() => {
    // Update display value if parent value changes, converting from cents
    const formatted = formatCurrency(value / 100);
    if (parseCurrency(displayValue) !== value / 100) {
      setDisplayValue(formatted);
    }
  }, [value, displayValue]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const rawValue = e.target.value;
    const numericValue = rawValue.replace(/\D/g, '');
    const numberValue = parseInt(numericValue, 10) || 0;

    // Store value in cents
    onChange(numberValue);

    setDisplayValue(formatCurrency(numberValue / 100));
  };

  return (
    <input
      type="text"
      id={id}
      name={name}
      value={displayValue}
      onChange={handleChange}
      className="w-full px-4 py-2 bg-slate-700 border border-slate-600 text-white rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 transition duration-150"
    />
  );
};

export default CurrencyInput;