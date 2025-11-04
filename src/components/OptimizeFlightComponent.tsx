import { useEffect, useState } from "react";
import type OptimizationFlight from "../entity/OptimizationFlight";
import PieFuelChart from "./PieFuelChart";
import type ScoreEvaluation from "../entity/ScoreEvaluation";
import { TableForecastFlight } from "./TableForecastFlight";
import type WeatherReport from "../entity/WeatherReport";
import { TableCretiriaFactors } from "./TableCretiriaFactors";
import type ScoreCriteria from "../entity/ScoreCriteria";

type Props = {
  item: string;
  optimizationObject?: OptimizationFlight;
};

export const OptimizeFlightComponent: React.FC<Props> = ({ optimizationObject, item }) => {
  const [scoreEvaluation, setScoreEvaluation] = useState<ScoreEvaluation>();
  const [weatherReport, setWeatherReport] = useState<WeatherReport>();
  const [scoreCriteria, setscoreCriteria] = useState<ScoreCriteria[]>([]);

  useEffect(() => {
    if (optimizationObject?.scoreEvaluationResult) {
      const result = optimizationObject.scoreEvaluationResult.find(
        (itemResult) => itemResult.route === item
      );
      const resultWeather = optimizationObject.weatherReport.find(
        (itemResult) => itemResult.route === item
      );
      const resultScoreCriteria = optimizationObject.score;
      setWeatherReport(resultWeather ? structuredClone(resultWeather) : undefined);
      setScoreEvaluation(result ? structuredClone(result) : undefined);
      setscoreCriteria(resultScoreCriteria)
    }
  }, [item, optimizationObject]);

  const safeSum = (obj?: any) =>
    (obj?.fuelCapacity ?? 0) +
    (obj?.meteorologiFactors ?? 0) +
    (obj?.time ?? 0) +
    (obj?.weight ?? 0);

  if (!scoreEvaluation) {
    return <p>No hay datos disponibles para la ruta seleccionada.</p>;
  }

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        justifyContent: "flex-start",
        padding: "10px 20px",
        marginLeft: '100px'
      }}
    >
      <h2 style={{ marginLeft: '50px', fontSize: '40px', fontWeight: 'bold', marginTop: '60px', marginBottom: "-100px" }}>Optimization Next Flight</h2>
      <div
        style={{
          display: "flex",
          flexDirection: "row",
          alignItems: "flex-start",
          justifyContent: "flex-start",
          gap: "10px",
          marginBottom: "20px",
        }}
      >
        {scoreEvaluation?.criterionScores.map((item, index) => {
          const routeVal = safeSum(item.criteriaOptimization[0]);
          const altVal = safeSum(item.criteriaOptimization[1]);

          return (
            <div
              key={index}
              style={{
                width: "180px",
                transform: "scale(0.85)",
                textAlign: "center",
                marginRight: '35px',
                marginTop: '100px'
              }}
            >
              <PieFuelChart
                airplaneModel={item.model}
                route={item.criteriaOptimization[0]?.route}
                alternativeRoute={item.criteriaOptimization[1]?.route}
                routeValue={routeVal}
                alternativeRouteValue={altVal}
              />
              <p style={{ fontSize: "0.8rem", marginTop: "-10px" }}>{item.model}</p>
              <div key={index} style={{
                transform: "scale(0.8)",
                marginRight: '100px',
                paddingLeft: '50px',
                paddingRight: '50px'
              }}>
              </div>
            </div>
          );
        })}
        <div style={{ marginTop: "180px", marginLeft: "90px" }}>
          <h2 style={{ textAlign: 'left', fontSize: '25px', fontWeight: 'bold' }}>Criteria Factories</h2>
          <TableCretiriaFactors handleFuelConsume={scoreCriteria} />
        </div>
      </div>
      <div
  style={{
    width: "100%",
    overflowX: "auto", // permite scroll si se pasa el ancho
    display: "flex",   // 🔹 usa flexbox para mayor control
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "flex-start", // 🔹 asegura alineación a la izquierda
    gap: "20px",
    padding: "10px 0",
    scrollBehavior: "smooth",
  }}
>
  {scoreEvaluation?.criterionScores.map((item, index) => (
    <div
      key={index}
      style={{
        flexShrink: 0,             // evita que se reduzca con scroll
        transform: "scale(0.7)",   // 🔹 puedes ajustar la escala sin desplazar
        transformOrigin: "left top", // 🔹 el escalado parte desde la izquierda
        background: "#fff",
        borderRadius: "8px",
        boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
        padding: "15px",
        minWidth: "300px",
        textAlign: "left",
        marginRight: "-240px"
      }}
    >
      <h2
        style={{
          fontSize: "20px",
          fontWeight: "bold",
          marginBottom: "10px",
        }}
      >
        Criteria Factors — {item.model}
      </h2>

      <TableCretiriaFactors handleFuelConsume={item.criteriaOptimization} />
    </div>
  ))}
</div>
      <div style={{ width: "100%" }}>
        <h2 style={{ textAlign: 'left', fontSize: '25px', fontWeight: 'bold' }}>Weather Forecast</h2>
        <TableForecastFlight handleFuelConsume={weatherReport} />
      </div>
    </div>
  );
};

export default OptimizeFlightComponent;
