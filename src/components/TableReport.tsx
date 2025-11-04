import React from 'react';
import moment from 'moment';
import type WeatherReport from '../entity/WeatherReport';

type Props = {
  handleFuelConsume: [WeatherReport];
};

export const TableReport: React.FC<Props> = ({ handleFuelConsume }) => {
  console.log("TableReport data:", handleFuelConsume?.route);

  if (!handleFuelConsume) {
    return <p>No hay datos disponibles para mostrar.</p>;
  }

  return (
    <table className="my-table">
      <thead>
        <tr>
          <th>ID</th>
          <th>Date</th>
          <th>Humidity (%)</th>
          <th>Precipitation (mm)</th>
          <th>Temperature (°C)</th>
          <th>Turbulence Intensity</th>
          <th>Visibility (km)</th>
          <th>Weight (kg)</th>
          <th>Wind Speed (km/h)</th>
          <th>Wind Direction (°)</th>
          <th>Icing Level</th>
        </tr>
      </thead>
      <tbody>
        {handleFuelConsume.map((row, index) => (
          <tr key={index}>
            <td>{index + 1}</td>
            <td>{moment(row.dateTime).format('DD/MM/YYYY')}</td>
            <td>{row.humidityPercentage}</td>
            <td>{row.precipitation}</td>
            <td>{row.temperatureCentigrade}</td>
            <td>{row.turbulence_EDR}</td>
            <td>{row.visibility_km}</td>
            <td>{row.weight}</td>
            <td>{row.windSpeed_kmh}</td>
            <td>{row.windDirection}</td>
            <td>{row.icing}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};