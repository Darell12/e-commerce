import React, { useEffect } from 'react';
import { CheckCircle, X } from 'lucide-react';

interface ToastAction {
  label: string;
  href?: string;
  onClick?: () => void;
}

interface ToastProps {
  title: string;
  message: string;
  actions?: ToastAction[];
  duration?: number; // ms
  onClose?: () => void;
}

const Toast: React.FC<ToastProps> = ({ title, message, actions = [], duration = 4000, onClose }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose?.();
    }, duration);
    return () => clearTimeout(timer);
  }, [duration, onClose]);

  return (
    <div className="fixed bottom-4 left-4 right-4 sm:right-6 sm:left-auto sm:w-96 z-50">
      <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg p-4 flex items-start space-x-3">
        <div className="flex-shrink-0">
          <CheckCircle className="h-6 w-6 text-green-600" />
        </div>
        <div className="flex-1">
          <p className="font-semibold text-gray-900 dark:text-white">{title}</p>
          <p className="text-sm text-gray-700 dark:text-gray-300 mt-1">{message}</p>
          {actions.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-2">
              {actions.map((a, idx) => (
                a.href ? (
                  <a
                    key={idx}
                    href={a.href}
                    className="inline-flex items-center text-sm bg-blue-600 hover:bg-blue-700 text-white px-3 py-1.5 rounded-md"
                  >
                    {a.label}
                  </a>
                ) : (
                  <button
                    key={idx}
                    onClick={a.onClick}
                    className="inline-flex items-center text-sm bg-blue-600 hover:bg-blue-700 text-white px-3 py-1.5 rounded-md"
                  >
                    {a.label}
                  </button>
                )
              ))}
            </div>
          )}
        </div>
        <button
          aria-label="Cerrar"
          onClick={onClose}
          className="flex-shrink-0 p-1 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
};

export default Toast;

