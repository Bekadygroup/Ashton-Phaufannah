
import React from 'react';
import { ShieldAlertIcon } from './Icons';

interface ErrorDisplayProps {
  message: string;
}

export const ErrorDisplay: React.FC<ErrorDisplayProps> = ({ message }) => (
  <div className="bg-red-900/50 border border-red-500 text-red-300 px-4 py-3 rounded-lg relative flex items-center gap-3" role="alert">
    <ShieldAlertIcon />
    <div>
        <strong className="font-bold">Erreur: </strong>
        <span className="block sm:inline">{message}</span>
    </div>
  </div>
);
