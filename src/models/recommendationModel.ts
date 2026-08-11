import type { SimulationResult } from "./energyModel"

export interface EnergyRecommendation {
  type: "storage" | "solar" | "wind" | "grid" | "balanced"
  title: string
  description: string
  impact: string
  priority: "High" | "Medium" | "Low"
}

export function generateEnergyRecommendations(
  simulation: SimulationResult,
  solarCapacity: number,
  windCapacity: number,
  batteryCapacity: number,
): EnergyRecommendation[] {

  const recommendations: EnergyRecommendation[] = []

  const gridDependence =
    simulation.totalDemand > 0
      ? (simulation.gridEnergy / simulation.totalDemand) * 100
      : 0

  const renewableShare =
    simulation.totalDemand > 0
      ? (simulation.renewableGeneration /
          simulation.totalDemand) *
        100
      : 0

  if (gridDependence > 20 && batteryCapacity < 5000) {
    recommendations.push({
      type: "storage",
      title: "Increase battery storage",
      description:
        "The system remains significantly dependent on grid energy. Increasing storage capacity could capture more excess renewable generation and shift it into periods of higher demand.",
      impact:
        "Potentially lower grid dependence and improved energy resilience.",
      priority: "High",
    })
  }

  if (
    solarCapacity < windCapacity &&
    renewableShare < 80
  ) {
    recommendations.push({
      type: "solar",
      title: "Consider additional solar capacity",
      description:
        "Solar generation is relatively low compared with wind capacity. Additional solar PV could improve daytime renewable generation and reduce reliance on the grid.",
      impact:
        "Higher daytime renewable contribution.",
      priority: "Medium",
    })
  }

  if (
    windCapacity < solarCapacity * 0.25 &&
    renewableShare < 70
  ) {
    recommendations.push({
      type: "wind",
      title: "Consider increasing wind capacity",
      description:
        "Wind generation can complement the daytime solar profile by providing renewable generation during hours when solar output is limited.",
      impact:
        "Improved renewable availability across the day.",
      priority: "Medium",
    })
  }

  if (gridDependence > 40) {
    recommendations.push({
      type: "grid",
      title: "Reduce grid dependence",
      description:
        "A substantial portion of simulated demand is currently supplied by the grid. A combination of additional renewable generation and storage would improve system autonomy.",
      impact:
        "Greater decentralised energy independence.",
      priority: "High",
    })
  }

  if (
    gridDependence <= 20 &&
    renewableShare >= 70
  ) {
    recommendations.push({
      type: "balanced",
      title: "System configuration is well balanced",
      description:
        "The current configuration provides a strong renewable contribution while maintaining relatively low grid dependence.",
      impact:
        "Good balance between renewable generation, storage and demand.",
      priority: "Low",
    })
  }

  if (recommendations.length === 0) {
    recommendations.push({
      type: "balanced",
      title: "Maintain the current configuration",
      description:
        "The simulated system does not show a major constraint requiring immediate capacity changes.",
      impact:
        "Current configuration appears reasonably balanced.",
      priority: "Low",
    })
  }

  return recommendations.slice(0, 3)
}