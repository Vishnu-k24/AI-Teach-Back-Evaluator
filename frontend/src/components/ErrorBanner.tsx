import React from 'react';
import { AlertCircle, X } from 'lucide-react';

interface ErrorBannerProps {
  message: string;
  onDismiss: () => void;
}

export const ErrorBanner: React.FC<ErrorBannerProps> = ({ message, onDismiss }) => {
  return (
    <div className="mb-6 bg-softcoral-50 border border-softcoral-200 rounded-2xl p-4 flex items-start gap-3 text-softcoral-900 animate-pop-in shadow-xs">
      <AlertCircle className="w-5 h-5 text-softcoral-500 flex-shrink-0 mt-0.5" />
      <div className="flex-1 text-sm font-medium leading-relaxed">{message}</div>
      <button
        onClick={onDismiss}
        className="text-softcoral-500 hover:text-softcoral-700 p-1 rounded-lg transition focus:outline-none"
        title="Dismiss error"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
};
