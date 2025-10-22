
import React, { useState } from 'react';
import { LocationMarkerIcon } from './Icons';

interface TrafficFormProps {
  onPredict: (start: string, destination: string) => void;
  isLoading: boolean;
}

export const TrafficForm: React.FC<TrafficFormProps> = ({ onPredict, isLoading }) => {
  const [start, setStart] = useState('');
  const [destination, setDestination] = useState('');
  const [locationError, setLocationError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onPredict(start, destination);
  };

  const handleGetCurrentLocation = () => {
    if (navigator.geolocation) {
      setLocationError(null);
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setStart(`${position.coords.latitude}, ${position.coords.longitude}`);
        },
        (error) => {
          setLocationError("Impossible d'accéder à votre position. Veuillez vérifier les autorisations.");
          console.error("Geolocation error:", error);
        }
      );
    } else {
      setLocationError("La géolocalisation n'est pas supportée par votre navigateur.");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="space-y-4">
        <div>
          <label htmlFor="start" className="block text-sm font-medium text-loblolly mb-2">
            Point de départ
          </label>
          <div className="relative">
            <input
              id="start"
              type="text"
              value={start}
              onChange={(e) => setStart(e.target.value)}
              placeholder="Ex: Tour Eiffel, Paris"
              className="w-full p-3 pl-4 bg-bunker border border-ebony-clay rounded-lg text-white placeholder-storm-gray focus:ring-2 focus:ring-malibu focus:border-malibu transition"
              required
            />
            <button
              type="button"
              onClick={handleGetCurrentLocation}
              className="absolute inset-y-0 right-0 flex items-center pr-3 text-storm-gray hover:text-malibu transition"
              title="Utiliser ma position actuelle"
            >
              <LocationMarkerIcon />
            </button>
          </div>
           {locationError && <p className="text-red-400 text-sm mt-2">{locationError}</p>}
        </div>
        <div>
          <label htmlFor="destination" className="block text-sm font-medium text-loblolly mb-2">
            Destination
          </label>
          <input
            id="destination"
            type="text"
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            placeholder="Ex: Musée du Louvre, Paris"
            className="w-full p-3 pl-4 bg-bunker border border-ebony-clay rounded-lg text-white placeholder-storm-gray focus:ring-2 focus:ring-malibu focus:border-malibu transition"
            required
          />
        </div>
      </div>
      <button
        type="submit"
        disabled={isLoading}
        className="w-full bg-azure-radiance hover:bg-malibu text-white font-bold py-3 px-6 rounded-lg transition duration-300 ease-in-out disabled:bg-storm-gray disabled:cursor-not-allowed flex items-center justify-center"
      >
        {isLoading ? 'Analyse en cours...' : "Prévoir le trafic"}
      </button>
    </form>
  );
};
