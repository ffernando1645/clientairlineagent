export default interface WeatherReport {
    dateTime: Date;
    humidityPercentage: number;
    icing: number;
    precipitation: number;
    route: string;
    alternativeRoute: string;
    temperatureCentigrade: number;
    turbulence_EDR: number;
    visibility_km: number;
    weight: number;
    windDirection: number;
    windSpeed_kmh: number;
}