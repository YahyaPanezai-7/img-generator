
import React from 'react';

interface ErrorDisplayProps {
  message: string;
}

const ErrorDisplay: React.FC<ErrorDisplayProps> = ({ message }) => {
  return (
    <div className="p-4 text-center text-red-400 bg-red-900/20 rounded-lg max-w-md mx-auto">
      <p className="font-semibold">Oops! Something went wrong.</p>
      <p className="text-sm">{message}</p>
    </div>
  );
};

export default ErrorDisplay;
