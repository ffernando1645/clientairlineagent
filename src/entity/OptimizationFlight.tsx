import type ScoreCriteria from "./ScoreCriteria";
import type ScoreEvaluation from "./ScoreEvaluation"
import type WeatherReport from "./WeatherReport";

export default interface OptimizationFlight {
  score: [ScoreCriteria];
  weatherReport: [WeatherReport];
  scoreEvaluationResult: [ScoreEvaluation];

}