import { useEffect, useState } from 'react';
import type FuelConsume from '../entity/FuelConsume';
import type Airplane from '../entity/Airplane';


export const AirplaneComponent: React.FC<{}> = ({ }) => {

  const [airplane, setAirplane] = useState<Airplane[]>([]);

  useEffect(() => {
    const fetchData = async (): Promise<void> => {
      try {
        const response = await fetch("http://localhost:5181/WeatherForecast/airplanes");
        const data: Airplane[] = await response.json();
        if (data) {
          setAirplane(data);
        }
        console.log('AirplaneComponent rendered 11111111111111111: ', airplane);
      } catch (error) {
        console.error('Error al obtener datos:', error);
      }
    };

    fetchData();
  }, []);

  useEffect(() => {
    console.log('Airplane actualizado: ', airplane);
  }, [airplane]);

  return (
    <>
      {airplane.length > 0 &&
        <table className="my-table">
          <thead>
            <tr>
              <th>Model</th>
              <th>Fuel Capacity</th>
              <th>WeightCapacity (kl)</th>
              <th>Velocity (km/h)</th>
            </tr>
          </thead>
          <tbody>
            {airplane.map((plane, index) => (
              <tr key={index}>
                <td>{plane.Model || plane.model}</td>
                <td>{plane.FuelCapacity || plane.fuelCapacity}</td>
                <td>{plane.WeightCapacity || plane.weightCapacity}</td>
                <td>{plane.Time || plane.time}</td>
              </tr>
            ))}
          </tbody>
        </table>
      }
    </>
  );
}

export default AirplaneComponent;