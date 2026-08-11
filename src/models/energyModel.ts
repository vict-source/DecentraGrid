export interface EnergySystemInput {
  solarCapacity: number
  windCapacity: number
  batteryCapacity: number
  dailyDemand: number
}

export interface HourlyEnergyData {
  hour: number
  label: string
  solar: number
  wind: number
  renewable: number
  demand: number
  battery: number
  grid: number
  batteryCharge: number
  batteryDischarge: number
  curtailed: number
  unmetDemand: number
}

export interface SimulationResult {
  hourlyData: HourlyEnergyData[]

  totalDemand: number

  solarGeneration: number
  windGeneration: number
  renewableGeneration: number

  renewableEnergyUsed: number
  renewablePenetration: number

  gridEnergy: number

  batteryCapacity: number
  batteryUtilisation: number

  curtailedEnergy: number
  unmetDemand: number

  reliability: number
  estimatedCO2Reduction: number
}

export function simulateEnergySystem(
  input: EnergySystemInput,
): SimulationResult {
  const hourlyData: HourlyEnergyData[] = []

  const averageHourlyDemand = input.dailyDemand / 24

  // Start the battery at 50% state of charge.
  let batteryLevel = input.batteryCapacity * 0.5

  let totalDemand = 0
  let solarGeneration = 0
  let windGeneration = 0
  let gridEnergy = 0

  let renewableEnergyUsed = 0
  let curtailedEnergy = 0
  let unmetDemand = 0

  /*
   * Simplified solar generation profile.
   * Generation occurs primarily during daylight hours
   * and reaches its maximum around midday.
   */
  const solarProfile = [
    0,
    0,
    0,
    0,
    0.02,
    0.08,
    0.2,
    0.4,
    0.6,
    0.78,
    0.9,
    0.98,
    1,
    0.96,
    0.86,
    0.7,
    0.5,
    0.28,
    0.1,
    0.02,
    0,
    0,
    0,
    0,
  ]

  /*
   * Simplified wind generation profile.
   * Wind availability varies throughout the day.
   */
  const windProfile = [
    0.55,
    0.6,
    0.58,
    0.52,
    0.48,
    0.5,
    0.56,
    0.62,
    0.68,
    0.64,
    0.58,
    0.54,
    0.5,
    0.48,
    0.52,
    0.6,
    0.66,
    0.7,
    0.68,
    0.64,
    0.6,
    0.58,
    0.56,
    0.54,
  ]

  /*
   * Community electricity-demand profile.
   * Demand is slightly higher during morning
   * and evening periods.
   */
  const demandProfile = [
    0.72,
    0.68,
    0.65,
    0.64,
    0.66,
    0.72,
    0.8,
    0.9,
    0.96,
    0.92,
    0.88,
    0.86,
    0.84,
    0.85,
    0.88,
    0.94,
    1.02,
    1.15,
    1.22,
    1.18,
    1.05,
    0.94,
    0.84,
    0.76,
  ]

  const demandScale = demandProfile.reduce(
    (sum, value) => sum + value,
    0,
  )

  for (let hour = 0; hour < 24; hour++) {
    const demand =
      (averageHourlyDemand *
        demandProfile[hour] *
        24) /
      demandScale

    const solar =
      input.solarCapacity * solarProfile[hour]

    const wind =
      input.windCapacity * windProfile[hour]

    const renewable = solar + wind

    let batteryCharge = 0
    let batteryDischarge = 0
    let grid = 0
    let curtailed = 0
    let hourlyUnmetDemand = 0

    const renewableToLoad = Math.min(
      renewable,
      demand,
    )

    const surplus = renewable - renewableToLoad
    const deficit = demand - renewableToLoad

    /*
     * Renewable generation first serves the community load.
     */
    renewableEnergyUsed += renewableToLoad

    /*
     * Surplus renewable electricity charges the battery.
     */
    if (surplus > 0) {
      const availableStorage =
        input.batteryCapacity - batteryLevel

      batteryCharge = Math.min(
        surplus,
        availableStorage,
      )

      batteryLevel += batteryCharge

      /*
       * Any remaining surplus cannot be stored
       * and is therefore curtailed.
       */
      curtailed = surplus - batteryCharge
      curtailedEnergy += curtailed
    }

    /*
     * If renewable generation cannot satisfy demand,
     * discharge the battery first.
     */
    if (deficit > 0) {
      batteryDischarge = Math.min(
        deficit,
        batteryLevel,
      )

      batteryLevel -= batteryDischarge

      const remainingDeficit =
        deficit - batteryDischarge

      /*
       * Remaining demand is supplied by the grid.
       */
      grid = remainingDeficit

      gridEnergy += grid

      /*
       * If there were no grid connection,
       * this would represent unmet demand.
       *
       * We keep the value at zero for the
       * grid-connected base scenario.
       */
      hourlyUnmetDemand = 0
      unmetDemand += hourlyUnmetDemand
    }

    totalDemand += demand
    solarGeneration += solar
    windGeneration += wind

    hourlyData.push({
      hour,
      label: `${hour.toString().padStart(2, "0")}:00`,
      solar,
      wind,
      renewable,
      demand,
      battery: batteryLevel,
      grid,
      batteryCharge,
      batteryDischarge,
      curtailed,
      unmetDemand: hourlyUnmetDemand,
    })
  }

  const renewableGeneration =
    solarGeneration + windGeneration

  /*
   * Renewable energy actually used to satisfy demand,
   * either directly or through the battery.
   */
  const batteryDischargeTotal =
    hourlyData.reduce(
      (sum, hour) =>
        sum + hour.batteryDischarge,
      0,
    )

  renewableEnergyUsed += batteryDischargeTotal

  const renewablePenetration =
    totalDemand > 0
      ? Math.min(
          100,
          (renewableEnergyUsed / totalDemand) *
            100,
        )
      : 0

  /*
   * Battery utilisation represents the proportion
   * of available storage capacity that was cycled
   * during the simulation.
   */
  const totalBatteryThroughput =
    hourlyData.reduce(
      (sum, hour) =>
        sum +
        hour.batteryCharge +
        hour.batteryDischarge,
      0,
    )

  const batteryUtilisation =
    input.batteryCapacity > 0
      ? Math.min(
          100,
          (totalBatteryThroughput /
            (input.batteryCapacity * 2)) *
            100,
        )
      : 0

  /*
   * Reliability indicates the percentage of demand
   * successfully supplied.
   */
  const reliability =
    totalDemand > 0
      ? ((totalDemand - unmetDemand) /
          totalDemand) *
        100
      : 100

  /*
   * Simplified emissions indicator.
   *
   * Assumption:
   * 0.4 kg CO2e per kWh of displaced grid electricity.
   *
   * This is intentionally presented as an estimate,
   * not a site-specific emissions calculation.
   */
  const estimatedCO2Reduction =
    renewableEnergyUsed * 0.4

  return {
    hourlyData,

    totalDemand,

    solarGeneration,
    windGeneration,
    renewableGeneration,

    renewableEnergyUsed,
    renewablePenetration,

    gridEnergy,

    batteryCapacity: input.batteryCapacity,
    batteryUtilisation,

    curtailedEnergy,
    unmetDemand,

    reliability,
    estimatedCO2Reduction,
  }
}