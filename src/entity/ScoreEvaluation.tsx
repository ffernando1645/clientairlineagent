import type CriterionScore from "./CriterionScore";

export default interface ScoreEvaluation {
  route: string;
  criterionScores: [CriterionScore];
}