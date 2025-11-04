import React from 'react';
import moment from 'moment';
import type ScoreCriteria from '../entity/ScoreCriteria';

type Props = {
  handleFuelConsume: ScoreCriteria[];
};

export const TableCretiriaFactors: React.FC<Props> = ({ handleFuelConsume }) => {

  if (!handleFuelConsume) {
    return <p>No hay datos disponibles para mostrar.</p>;
  }
 
  return (
    <table className="my-table">
      <thead>
        <tr>
          <th>Route</th>
          <th>Meteorologi</th>
          <th>Fuel Capacity</th>
          <th>Flight Time</th>
          <th>Weight Capacity</th>
        </tr>
      </thead>
      <tbody>
        {handleFuelConsume.map((item, index) => 
          <tr key={index}>
            <td>{item.route}</td>
            <td>{item.meteorologiFactors}</td>
            <td>{item.fuelCapacity}</td>
            <td>{item.time}</td>
            <td>{item.weight}</td>

          </tr>
          )}
      </tbody>
    </table>
  );
};