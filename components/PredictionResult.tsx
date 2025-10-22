import React from 'react';
import type { TrafficPrediction, CongestionLevel } from '../types';
import { ClockIcon, RouteIcon, ShieldCheckIcon, ShieldExclamationIcon, ShieldAlertIcon } from './Icons';

interface PredictionResultProps {
  prediction: TrafficPrediction;
}

// FIX: Replaced JSX.Element with React.ReactElement to resolve "Cannot find namespace 'JSX'" error.
const congestionStyles: { [key in CongestionLevel]: { color: string; icon: React.ReactElement; label: string } } = {
  'Faible': { color: 'text-green-400', icon: <ShieldCheckIcon />, label: 'Faible' },
  'Modéré': { color: 'text-yellow-400', icon: <ShieldExclamationIcon />, label: 'Modéré' },
  'Élevé': { color: 'text-red-400', icon: <ShieldAlertIcon />, label: 'Élevé' },
};

export const PredictionResult: React.FC<PredictionResultProps> = ({ prediction }) => {
  const { travelTime, congestionLevel, summary, alternativeRoute } = prediction;
  const style = congestionStyles[congestionLevel];

  return (
    <div className="bg-shark border border-ebony-clay rounded-2xl shadow-xl p-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4">
        <h2 className="text-2xl font-bold text-white mb-2 sm:mb-0">Votre Prévision</h2>
        <div className={`flex items-center gap-2 px-3 py-1 rounded-full text-sm font-semibold ${style.color}`}>
          {style.icon}
          <span>Niveau de congestion : {style.label}</span>
        </div>
      </div>
      
      <div className="space-y-6">
        <div className="flex items-center gap-4 p-4 bg-ebony-clay rounded-lg">
          <ClockIcon className="h-8 w-8 text-malibu" />
          <div>
            <p className="text-sm text-storm-gray">Temps de trajet estimé</p>
            <p className="text-xl font-semibold text-white">{travelTime}</p>
          </div>
        </div>

        <div>
            <p className="text-md font-medium text-loblolly mb-2">Résumé des conditions :</p>
            <p className="text-storm-gray bg-ebony-clay p-4 rounded-lg">{summary}</p>
        </div>

        {alternativeRoute && (
          <div className="border-t border-ebony-clay pt-6">
            <h3 className="text-lg font-semibold text-white mb-3">Itinéraire Alternatif Suggéré</h3>
            <div className="p-4 bg-ebony-clay rounded-lg space-y-3">
              <div className="flex items-center gap-3">
                <RouteIcon className="h-6 w-6 text-malibu" />
                <p className="font-bold text-white">{alternativeRoute.name}</p>
              </div>
              <p><strong className="text-loblolly">Temps de trajet:</strong> {alternativeRoute.travelTime}</p>
              <p className="text-storm-gray">{alternativeRoute.summary}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
