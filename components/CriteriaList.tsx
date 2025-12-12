import React from 'react';
import { PasswordCriteria } from '../types';
import { Check, X } from 'lucide-react';

interface CriteriaListProps {
  criteria: PasswordCriteria;
}

export const CriteriaList: React.FC<CriteriaListProps> = ({ criteria }) => {
  const items = [
    { label: "At least 8 characters", valid: criteria.length },
    { label: "Uppercase letter", valid: criteria.uppercase },
    { label: "Lowercase letter", valid: criteria.lowercase },
    { label: "Number", valid: criteria.number },
    { label: "Special symbol", valid: criteria.special },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-6">
      {items.map((item, index) => (
        <div 
          key={index} 
          className={`flex items-center space-x-2 px-3 py-2 rounded-lg border transition-colors duration-300 ${
            item.valid 
              ? "bg-green-500/10 border-green-500/30 text-green-400" 
              : "bg-slate-800 border-slate-700 text-slate-400"
          }`}
        >
          {item.valid ? (
            <Check className="w-4 h-4 shrink-0" />
          ) : (
            <X className="w-4 h-4 shrink-0" />
          )}
          <span className="text-sm font-medium">{item.label}</span>
        </div>
      ))}
    </div>
  );
};