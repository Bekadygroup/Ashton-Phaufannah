
export type CongestionLevel = 'Faible' | 'Modéré' | 'Élevé';

export interface AlternativeRoute {
  name: string;
  travelTime: string;
  summary: string;
}

export interface TrafficPrediction {
  travelTime: string;
  congestionLevel: CongestionLevel;
  summary: string;
  alternativeRoute?: AlternativeRoute;
}
