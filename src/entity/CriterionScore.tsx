/**
 * 
 * {
          "model": "string",
          "criteriaOptimization": [
            {
              "route": "string",
              "meteorologiFactors": 0,
              "fuelCapacity": 0,
              "time": 0,
              "weight": 0
            }
          ]
        }
 * 
 */

import type ScoreCriteria from "./ScoreCriteria";

export default interface CriterionScore {
  model: string;
  criteriaOptimization: [ScoreCriteria];
}