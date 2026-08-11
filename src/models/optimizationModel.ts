import {
  simulateEnergySystem,
  type EnergySystemInput,
} from "./energyModel"

export interface OptimizationScenario {
  name: string
  description: string
  solarCapacity: number
  windCapacity: number
  batteryCapacity: number
  renewablePenetration: number
  gridEnergy: number
  batteryUtilisation: number
  score: number
}

export interface OptimizationResult {
  scenarios: OptimizationScenario[]
  recommended: OptimizationScenario
}

export function optimizeEnergySystem(
  baseInput: EnergySystemInput,
): OptimizationResult {
  const scenarios: EnergySystemInput[] = [
    {
      ...baseInput,
      solarCapacity: baseInput.solarCapacity,
      windCapacity: baseInput.windCapacity,
      batteryCapacity: baseInput.batteryCapacity,
    },

    {
      ...baseInput,
      solarCapacity: baseInput.solarCapacity * 1.5,
      windCapacity: baseInput.windCapacity * 1.5,
      batteryCapacity: baseInput.batteryCapacity * 1.5,
    },

    {
      ...baseInput,
      solarCapacity: baseInput.solarCapacity * 2,
      windCapacity: baseInput.windCapacity * 1.5,
      batteryCapacity: baseInput.batteryCapacity * 2,
    },

    {
      ...baseInput,
      solarCapacity: baseInput.solarCapacity * 1.5,
      windCapacity: baseInput.windCapacity * 2,
      batteryCapacity: baseInput.batteryCapacity * 2,
    },
  ]

  const names = [
    "Current configuration",
    "Balanced renewable",
    "Renewable-focused",
    "Wind and storage",
  ]

  const descriptions = [
    "Baseline configuration defined by the user.",
    "Increases renewable generation and storage proportionally.",
    "Prioritises renewable generation for higher local energy contribution.",
    "Combines stronger wind generation with additional storage capacity.",
  ]

  const results: OptimizationScenario[] = scenarios.map(
    (scenario, index) => {
      const simulation = simulateEnergySystem(scenario)

      /*
       * Decision score:
       * - Higher renewable penetration is rewarded.
       * - Lower grid dependence is rewarded.
       * - Excessive battery utilisation is penalised.
       *
       * This is a simplified decision-support objective,
       * not a full engineering optimisation model.
       */

      const gridDependence =
        simulation.totalDemand > 0
          ? (simulation.gridEnergy / simulation.totalDemand) * 100
          : 0

      const score =
        simulation.renewablePenetration * 0.6 +
        (100 - gridDependence) * 0.3 +
        (100 - simulation.batteryUtilisation) * 0.1

      return {
        name: names[index],
        description: descriptions[index],
        solarCapacity: scenario.solarCapacity,
        windCapacity: scenario.windCapacity,
        batteryCapacity: scenario.batteryCapacity,
        renewablePenetration:
          simulation.renewablePenetration,
        gridEnergy: simulation.gridEnergy,
        batteryUtilisation:
          simulation.batteryUtilisation,
        score,
      }
    },
  )

  const recommended = [...results].sort(
    (a, b) => b.score - a.score,
  )[0]

  return {
    scenarios: results,
    recommended,
  }
}