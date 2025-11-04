import React from 'react';
import { Pie } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  Title
} from 'chart.js';

// Registrar los componentes necesarios de ChartJS
ChartJS.register(ArcElement, Tooltip, Legend, Title);

type Props = {
  airplaneModel: string;
  routeValue: number;
  alternativeRouteValue: number;
  route: string;
  alternativeRoute: string;
};

export const PieFuelChart: React.FC<Props> = ({ airplaneModel, routeValue, alternativeRouteValue, route, alternativeRoute }) => {
  // Variables de ejemplo
  const fuelUsed = routeValue;       // litros de combustible usado
  const fuelRemaining = alternativeRouteValue;  // litros de combustible restante

  const data = {
    labels: ['Direct route: ' + route, 'Alternative Route: ' + alternativeRoute],
    datasets: [
      {
        label: 'Distribución de Combustible',
        data: [fuelUsed, fuelRemaining],
        backgroundColor: ['#ff6384', '#36a2eb'], // Colores de las secciones
        borderColor: ['#fff', '#fff'],
        borderWidth: 2,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      title: {
        display: true,
        font: { size: 18 },
      },
      legend: {
        position: 'bottom' as const,
      },
    },
  };

  return (
    <div style={{ width: '400px', margin: '0 auto' }}>
      <Pie data={data} options={options} />
    </div>
  );
};

export default PieFuelChart;
