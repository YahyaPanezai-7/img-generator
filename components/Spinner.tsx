
import React from 'react';

interface SpinnerProps {
  large?: boolean;
}

const Spinner: React.FC<SpinnerProps> = ({ large = false }) => {
  const sizeClasses = large ? 'w-16 h-16' : 'w-5 h-5';
  return (
    <div className={`animate-spin rounded-full ${sizeClasses} border-b-2 border-t-2 border-white`}></div>
  );
};

export default Spinner;
