
import React, { useState, useCallback } from 'react';
import { getTrafficPrediction } from './services/geminiService';
import type { TrafficPrediction } from './types';
import { TrafficForm } from './components/TrafficForm';
import { PredictionResult } from './components/PredictionResult';
import { Loader } from './components/Loader';
import { ErrorDisplay } from './components/ErrorDisplay';
import { CarIcon, LogoIcon } from './components/Icons';

const App: React.FC = () => {
  const [prediction, setPrediction] = useState<TrafficPrediction | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handlePrediction = useCallback(async (start: string, destination: string) => {
    if (!start || !destination) {
      setError("Veuillez renseigner le point de départ et la destination.");
      return;
    }
    setIsLoading(true);
    setError(null);
    setPrediction(null);
    try {
      const result = await getTrafficPrediction(start, destination);
      setPrediction(result);
    } catch (err) {
      console.error(err);
      setError("Une erreur est survenue lors de la récupération des prévisions. Veuillez réessayer.");
    } finally {
      setIsLoading(false);
    }
  }, []);

  return (
    <div className="min-h-screen bg-bunker flex flex-col items-center p-4 sm:p-6 font-sans">
      <header className="w-full max-w-4xl mb-8 text-center">
        <div className="flex items-center justify-center gap-4 mb-4">
            <LogoIcon />
            <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight">
                Prévision d'Embouteillages
            </h1>
        </div>
        <p className="text-lg text-storm-gray">
            Anticipez le trafic et voyagez sereinement grâce à l'IA.
        </p>
      </header>
      
      <main className="w-full max-w-2xl">
        <div className="bg-shark border border-ebony-clay rounded-2xl shadow-2xl p-6 sm:p-8">
          <TrafficForm onPredict={handlePrediction} isLoading={isLoading} />
        </div>
        
        <div className="mt-8">
          {isLoading && <Loader />}
          {error && <ErrorDisplay message={error} />}
          {prediction && !isLoading && <PredictionResult prediction={prediction} />}
          {!prediction && !isLoading && !error && (
            <div className="text-center p-8 bg-shark border border-ebony-clay rounded-2xl">
              <CarIcon className="mx-auto h-16 w-16 text-storm-gray" />
              <p className="mt-4 text-storm-gray">
                Entrez un point de départ et une destination pour voir la prévision de trafic ici.
              </p>
            </div>
          )}
        </div>
      </main>
      <footer className="w-full max-w-4xl mt-12 text-center text-storm-gray text-sm">
        <p>Propulsé par l'API Google Gemini</p>
      </footer>
    </div>
  );
};

export default App;
