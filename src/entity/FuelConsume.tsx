import type WeatherReport from './WeatherReport';

export default interface FuelConsume {
  route: string;
  AlternativeRoute: string;
  dataResponse: [number];
  flightHour: [string];
  weatherReport: [WeatherReport];
}