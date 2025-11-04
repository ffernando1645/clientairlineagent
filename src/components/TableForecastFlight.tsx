import React from 'react';
import moment from 'moment';
import type WeatherReport from '../entity/WeatherReport';

type Props = {
  handleFuelConsume?: WeatherReport;
};

export const TableForecastFlight: React.FC<Props> = ({ handleFuelConsume }) => {
  console.log("TableReport data:", handleFuelConsume);

  if (!handleFuelConsume) {
    return <p>No hay datos disponibles para mostrar.</p>;
  }

  return (
    <table className="my-table">
      <thead>
        <tr>
          <th>Date</th>
          <th>Humidity (%)</th>
          <th>Precipitation (mm)</th>
          <th>Temperature (°C)</th>
          <th>Turbulence Intensity</th>
          <th>Visibility (km)</th>
          <th>Wind Speed (km/h)</th>
          <th>Wind Direction (°)</th>
          <th>Icing Level</th>
        </tr>
      </thead>
      <tbody>
          <tr>
            <td>{moment(handleFuelConsume.dateTime).format('DD/MM/YYYY')}</td>
            <td>{handleFuelConsume.humidityPercentage}</td>
            <td>{handleFuelConsume.precipitation}</td>
            <td>{handleFuelConsume.temperatureCentigrade}</td>
            <td>{handleFuelConsume.turbulence_EDR}</td>
            <td>{handleFuelConsume.visibility_km}</td>
            <td>{handleFuelConsume.windSpeed_kmh}</td>
            <td>{handleFuelConsume.windDirection}</td>
            <td>{handleFuelConsume.icing}</td>
          </tr>
      </tbody>
    </table>
  );
};