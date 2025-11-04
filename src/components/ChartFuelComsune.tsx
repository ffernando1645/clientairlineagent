import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  type ChartData,
} from 'chart.js';
import { useEffect, useState } from 'react';
import { Bar } from 'react-chartjs-2';
import type FuelConsume from '../entity/FuelConsume';

type Props = {
  route?: string;
  handleAlterRoute: (data: string) => void;
  handleFuelConsume: (data: FuelConsume) => void;
};

export const ChartFuelComsume: React.FC<Props> = ({ route, handleFuelConsume, handleAlterRoute }) => {
  const [chartData, setChartData] = useState<ChartData<'bar', number[], string>>({
    labels: [],
    datasets: [],
  });

  ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend
  );

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top' as const,
      },
      title: {
        display: false
      },
    },
  };

  useEffect(() => {
    if (!route) return;
    const fetchData = async (): Promise<void> => {
      try {
        const response = await fetch("http://localhost:5181/WeatherForecast/fuelconsumption", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(route),
        });
        const data: FuelConsume = await response.json();

        if (data) {
          // 
          const labels = data.flyHour ?? [];

          const dataset = {
            labels,
            datasets: [
              {
                label: data.ruta ?? 'Sin Ruta',
                data: data.dataResponse ?? [],
                backgroundColor: 'rgba(53, 162, 235, 0.5)',
                
              },
            ],
          };
          handleAlterRoute(data.AlternativeRoute);
          handleFuelConsume(data);
          setChartData(dataset);

        }
      } catch (error) {
        console.error('Error al obtener datos:', error);
      }
    };

    fetchData();
  }, [route]);

  return (
    <>
      {chartData && <Bar style={{width: '600px'}} options={options} data={chartData} />}
    </>
  );
}