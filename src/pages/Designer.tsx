import { useState } from "react"
import {
  ArrowLeft,
  Battery,
  Home,
  Play,
  Sun,
  Wind,
  Zap,
  Leaf,
  AlertTriangle,
  Activity,
  Sparkles,
  TrendingUp,
  ShieldCheck,
} from "lucide-react"
import { Link } from "react-router-dom"
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area,
} from "recharts"
import Navbar from "../components/Navbar"
import { simulateEnergySystem } from "../models/energyModel"
import type { SimulationResult } from "../models/energyModel"
import {
  generateEnergyRecommendations,
} from "../models/recommendationModel"
import type {
  EnergyRecommendation,
} from "../models/recommendationModel"

function Designer() {
  const [population, setPopulation] = useState(1000)
  const [dailyDemand, setDailyDemand] = useState(4500)
  const [solarCapacity, setSolarCapacity] = useState(500)
  const [windCapacity, setWindCapacity] = useState(200)
  const [batteryCapacity, setBatteryCapacity] = useState(1000)

  const [simulation, setSimulation] =
    useState<SimulationResult | null>(null)

  const [recommendations, setRecommendations] =
    useState<EnergyRecommendation[]>([])

  const runSimulation = () => {
    const result = simulateEnergySystem({
      solarCapacity,
      windCapacity,
      batteryCapacity,
      dailyDemand,
    })

    setSimulation(result)

    const generatedRecommendations =
      generateEnergyRecommendations(
        result,
        solarCapacity,
        windCapacity,
        batteryCapacity,
      )

    setRecommendations(generatedRecommendations)
  }

  const renewableShare =
    simulation && simulation.totalDemand > 0
      ? Math.min(
          100,
          (simulation.renewableGeneration /
            simulation.totalDemand) *
            100,
        )
      : 0

  const supplyReliability =
    simulation && simulation.totalDemand > 0
      ? Math.max(
          0,
          Math.min(
            100,
            ((simulation.totalDemand -
              simulation.gridEnergy) /
              simulation.totalDemand) *
              100,
          ),
        )
      : 0

  const estimatedCO2Reduction =
    simulation
      ? simulation.renewableGeneration * 0.45
      : 0

  const systemStatus =
    simulation && supplyReliability >= 99
      ? "High supply reliability"
      : "Supply constraints detected"

  return (
    <div className="min-h-screen bg-[#f7f8f5] text-[#17211b]">

      <Navbar />

      <main className="mx-auto max-w-7xl px-6 py-12 sm:py-16">

        {/* HEADER */}
        <div className="mb-12">

          <Link
            to="/"
            className="mb-7 inline-flex items-center gap-2 text-sm text-gray-500 transition hover:text-[#17211b]"
          >
            <ArrowLeft size={15} />
            Back to platform
          </Link>

          <div className="max-w-3xl">

            <p className="text-xs font-medium uppercase tracking-[0.2em] text-gray-500">
              Energy System Designer
            </p>

            <h1 className="mt-4 text-4xl font-semibold tracking-[-0.03em] sm:text-5xl">
              Configure your energy system.
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-7 text-gray-600">
              Define the characteristics of a decentralised
              community and explore how renewable generation,
              storage and demand interact within the system.
            </p>

          </div>

        </div>

        {/* DESIGNER */}
        <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">

          {/* CONFIGURATION */}
          <section className="rounded-3xl border border-black/10 bg-white p-6 sm:p-8">

            <div className="mb-8">

              <p className="text-xs font-medium uppercase tracking-[0.16em] text-gray-400">
                Configuration
              </p>

              <h2 className="mt-2 text-xl font-semibold">
                System parameters
              </h2>

              <p className="mt-2 text-sm leading-6 text-gray-500">
                Adjust the parameters below to define the
                decentralised energy system you want to investigate.
              </p>

            </div>

            {/* POPULATION */}
            <div className="border-t border-black/10 py-6">

              <div className="flex items-end justify-between gap-4">

                <div>
                  <p className="text-sm font-medium">
                    Community population
                  </p>

                  <p className="mt-1 text-xs text-gray-400">
                    Number of residents served
                  </p>
                </div>

                <span className="text-lg font-semibold">
                  {population.toLocaleString()}
                </span>

              </div>

              <input
                type="range"
                min="100"
                max="10000"
                step="100"
                value={population}
                onChange={(e) =>
                  setPopulation(Number(e.target.value))
                }
                className="mt-5 w-full accent-[#17211b]"
              />

            </div>

            {/* DEMAND */}
            <div className="border-t border-black/10 py-6">

              <div className="flex items-end justify-between gap-4">

                <div>
                  <p className="text-sm font-medium">
                    Daily electricity demand
                  </p>

                  <p className="mt-1 text-xs text-gray-400">
                    Estimated community consumption
                  </p>
                </div>

                <span className="text-lg font-semibold">
                  {dailyDemand.toLocaleString()}
                  <span className="ml-1 text-xs font-normal text-gray-400">
                    kWh
                  </span>
                </span>

              </div>

              <input
                type="range"
                min="500"
                max="20000"
                step="100"
                value={dailyDemand}
                onChange={(e) =>
                  setDailyDemand(Number(e.target.value))
                }
                className="mt-5 w-full accent-[#17211b]"
              />

            </div>

            {/* SOLAR */}
            <div className="border-t border-black/10 py-6">

              <div className="flex items-center justify-between">

                <div className="flex items-center gap-3">

                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#f0f2ed]">
                    <Sun size={18} />
                  </div>

                  <div>
                    <p className="text-sm font-medium">
                      Solar PV
                    </p>

                    <p className="mt-1 text-xs text-gray-400">
                      Renewable generation
                    </p>
                  </div>

                </div>

                <span className="text-lg font-semibold">
                  {solarCapacity}
                  <span className="ml-1 text-xs font-normal text-gray-400">
                    kW
                  </span>
                </span>

              </div>

              <input
                type="range"
                min="0"
                max="5000"
                step="50"
                value={solarCapacity}
                onChange={(e) =>
                  setSolarCapacity(Number(e.target.value))
                }
                className="mt-5 w-full accent-[#17211b]"
              />

            </div>

            {/* WIND */}
            <div className="border-t border-black/10 py-6">

              <div className="flex items-center justify-between">

                <div className="flex items-center gap-3">

                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#f0f2ed]">
                    <Wind size={18} />
                  </div>

                  <div>
                    <p className="text-sm font-medium">
                      Wind
                    </p>

                    <p className="mt-1 text-xs text-gray-400">
                      Renewable generation
                    </p>
                  </div>

                </div>

                <span className="text-lg font-semibold">
                  {windCapacity}
                  <span className="ml-1 text-xs font-normal text-gray-400">
                    kW
                  </span>
                </span>

              </div>

              <input
                type="range"
                min="0"
                max="5000"
                step="50"
                value={windCapacity}
                onChange={(e) =>
                  setWindCapacity(Number(e.target.value))
                }
                className="mt-5 w-full accent-[#17211b]"
              />

            </div>

            {/* BATTERY */}
            <div className="border-y border-black/10 py-6">

              <div className="flex items-center justify-between">

                <div className="flex items-center gap-3">

                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#f0f2ed]">
                    <Battery size={18} />
                  </div>

                  <div>
                    <p className="text-sm font-medium">
                      Battery storage
                    </p>

                    <p className="mt-1 text-xs text-gray-400">
                      Available storage capacity
                    </p>
                  </div>

                </div>

                <span className="text-lg font-semibold">
                  {batteryCapacity.toLocaleString()}
                  <span className="ml-1 text-xs font-normal text-gray-400">
                    kWh
                  </span>
                </span>

              </div>

              <input
                type="range"
                min="0"
                max="10000"
                step="100"
                value={batteryCapacity}
                onChange={(e) =>
                  setBatteryCapacity(Number(e.target.value))
                }
                className="mt-5 w-full accent-[#17211b]"
              />

            </div>

            {/* RUN SIMULATION */}
            <button
              onClick={runSimulation}
              className="mt-8 flex w-full items-center justify-center gap-2 rounded-full bg-[#17211b] px-6 py-3.5 text-sm font-medium text-white transition hover:bg-[#26352c]"
            >
              <Play size={16} fill="currentColor" />
              Run Simulation
            </button>

          </section>

          {/* SYSTEM OVERVIEW */}
          <section>

            <div className="mb-4">

              <p className="text-xs font-medium uppercase tracking-[0.16em] text-gray-400">
                Live configuration
              </p>

              <h2 className="mt-2 text-xl font-semibold">
                System overview
              </h2>

            </div>

            <div className="rounded-3xl border border-black/10 bg-[#e9ede7] p-6 sm:p-8">

              <div className="grid gap-4">

                {/* COMMUNITY */}
                <div className="rounded-2xl border border-black/10 bg-white p-5">

                  <div className="flex items-center justify-between">

                    <div className="flex items-center gap-3">

                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#f0f2ed]">
                        <Home size={20} />
                      </div>

                      <div>
                        <p className="text-sm font-medium">
                          Community
                        </p>

                        <p className="text-xs text-gray-400">
                          Electricity demand
                        </p>
                      </div>

                    </div>

                    <p className="font-semibold">
                      {population.toLocaleString()}
                    </p>

                  </div>

                </div>

                {/* GENERATION */}
                <div className="grid grid-cols-2 gap-4">

                  <div className="rounded-2xl border border-black/10 bg-white p-5">

                    <Sun size={20} />

                    <p className="mt-5 text-sm font-medium">
                      Solar PV
                    </p>

                    <p className="mt-1 text-2xl font-semibold">
                      {solarCapacity}
                      <span className="ml-1 text-xs font-normal text-gray-400">
                        kW
                      </span>
                    </p>

                  </div>

                  <div className="rounded-2xl border border-black/10 bg-white p-5">

                    <Wind size={20} />

                    <p className="mt-5 text-sm font-medium">
                      Wind
                    </p>

                    <p className="mt-1 text-2xl font-semibold">
                      {windCapacity}
                      <span className="ml-1 text-xs font-normal text-gray-400">
                        kW
                      </span>
                    </p>

                  </div>

                </div>

                {/* STORAGE */}
                <div className="rounded-2xl bg-[#17211b] p-5 text-white">

                  <div className="flex items-center justify-between">

                    <div className="flex items-center gap-3">

                      <Battery size={20} />

                      <div>
                        <p className="text-sm font-medium">
                          Battery storage
                        </p>

                        <p className="text-xs text-white/45">
                          Energy reserve
                        </p>
                      </div>

                    </div>

                    <p className="font-semibold">
                      {batteryCapacity.toLocaleString()}
                      <span className="ml-1 text-xs font-normal text-white/45">
                        kWh
                      </span>
                    </p>

                  </div>

                </div>

              </div>

              {/* STATUS */}
              <div className="mt-5 flex items-center justify-between rounded-2xl border border-black/10 bg-white/70 px-5 py-4">

                <div className="flex items-center gap-3">

                  <span className="h-2 w-2 rounded-full bg-green-600" />

                  <div>

                    <p className="text-sm font-medium">
                      {simulation
                        ? "Simulation completed"
                        : "Configuration ready"}
                    </p>

                    <p className="text-xs text-gray-400">
                      {simulation
                        ? "24-hour energy balance calculated"
                        : "Awaiting simulation"}
                    </p>

                  </div>

                </div>

                <p className="text-xs text-gray-400">
                  24-hour horizon
                </p>

              </div>

            </div>

          </section>

        </div>

        {/* SIMULATION RESULTS */}
        {simulation && (
          <section className="mt-16">

            {/* RESULTS HEADER */}
            <div className="mb-8">

              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">

                <div>

                  <p className="text-xs font-medium uppercase tracking-[0.16em] text-gray-400">
                    Simulation results
                  </p>

                  <h2 className="mt-2 text-3xl font-semibold tracking-tight">
                    24-hour system performance
                  </h2>

                  <p className="mt-3 max-w-2xl text-sm leading-6 text-gray-500">
                    A simplified system-level assessment of
                    renewable generation, electricity demand,
                    storage behaviour and grid dependence.
                  </p>

                </div>

                <div className="rounded-full border border-black/10 bg-white px-4 py-2 text-xs text-gray-500">
                  Model horizon · 24 hours
                </div>

              </div>

            </div>

            {/* PRIMARY METRICS */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

              {/* RENEWABLE */}
              <div className="rounded-3xl border border-black/10 bg-white p-6">

                <div className="flex items-center justify-between">

                  <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
                    Renewable penetration
                  </p>

                  <Leaf size={18} />

                </div>

                <p className="mt-5 text-4xl font-semibold">
                  {renewableShare.toFixed(1)}
                  <span className="text-xl">%</span>
                </p>

                <p className="mt-2 text-xs text-gray-400">
                  Renewable generation relative to demand
                </p>

              </div>

              {/* GRID */}
              <div className="rounded-3xl border border-black/10 bg-white p-6">

                <div className="flex items-center justify-between">

                  <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
                    Grid dependence
                  </p>

                  <Zap size={18} />

                </div>

                <p className="mt-5 text-4xl font-semibold">
                  {simulation.gridEnergy.toFixed(0)}
                  <span className="ml-1 text-xl font-normal text-gray-400">
                    kWh
                  </span>
                </p>

                <p className="mt-2 text-xs text-gray-400">
                  Estimated grid energy requirement
                </p>

              </div>

              {/* RELIABILITY */}
              <div className="rounded-3xl border border-black/10 bg-white p-6">

                <div className="flex items-center justify-between">

                  <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
                    Supply reliability
                  </p>

                  <Activity size={18} />

                </div>

                <p className="mt-5 text-4xl font-semibold">
                  {supplyReliability.toFixed(1)}
                  <span className="text-xl">%</span>
                </p>

                <p className="mt-2 text-xs text-gray-400">
                  Demand supplied by renewable energy and storage
                </p>

              </div>

              {/* CO2 */}
              <div className="rounded-3xl border border-black/10 bg-white p-6">

                <div className="flex items-center justify-between">

                  <p className="text-xs font-medium uppercase tracking-wide text-gray-400">
                    CO₂ reduction
                  </p>

                  <Leaf size={18} />

                </div>

                <p className="mt-5 text-4xl font-semibold">
                  {estimatedCO2Reduction.toFixed(0)}
                  <span className="ml-1 text-xl font-normal text-gray-400">
                    kg
                  </span>
                </p>

                <p className="mt-2 text-xs text-gray-400">
                  Estimated avoided emissions
                </p>

              </div>

            </div>

            {/* GENERATION / STORAGE / ASSESSMENT */}
            <div className="mt-6 grid gap-6 lg:grid-cols-3">

              {/* GENERATION */}
              <div className="rounded-3xl border border-black/10 bg-white p-6">

                <p className="text-sm font-medium">
                  Renewable generation
                </p>

                <div className="mt-6 space-y-5">

                  <div>

                    <div className="flex justify-between text-sm">

                      <span className="text-gray-500">
                        Solar PV
                      </span>

                      <span className="font-medium">
                        {simulation.solarGeneration.toFixed(0)} kWh
                      </span>

                    </div>

                    <div className="mt-2 h-2 rounded-full bg-gray-100">

                      <div
                        className="h-2 rounded-full bg-[#d97706]"
                        style={{
                          width: `${
                            simulation.renewableGeneration > 0
                              ? (simulation.solarGeneration /
                                  simulation.renewableGeneration) *
                                100
                              : 0
                          }%`,
                        }}
                      />

                    </div>

                  </div>

                  <div>

                    <div className="flex justify-between text-sm">

                      <span className="text-gray-500">
                        Wind
                      </span>

                      <span className="font-medium">
                        {simulation.windGeneration.toFixed(0)} kWh
                      </span>

                    </div>

                    <div className="mt-2 h-2 rounded-full bg-gray-100">

                      <div
                        className="h-2 rounded-full bg-slate-500"
                        style={{
                          width: `${
                            simulation.renewableGeneration > 0
                              ? (simulation.windGeneration /
                                  simulation.renewableGeneration) *
                                100
                              : 0
                          }%`,
                        }}
                      />

                    </div>

                  </div>

                </div>

              </div>

              {/* STORAGE */}
              <div className="rounded-3xl border border-black/10 bg-white p-6">

                <p className="text-sm font-medium">
                  Storage performance
                </p>

                <div className="mt-6">

                  <p className="text-3xl font-semibold">
                    {simulation.batteryUtilisation.toFixed(1)}%
                  </p>

                  <p className="mt-1 text-xs text-gray-400">
                    Battery utilisation
                  </p>

                  <div className="mt-5 h-2 rounded-full bg-gray-100">

                    <div
                      className="h-2 rounded-full bg-[#17211b]"
                      style={{
                        width: `${Math.min(
                          100,
                          simulation.batteryUtilisation,
                        )}%`,
                      }}
                    />

                  </div>

                  <div className="mt-6">

                    <p className="text-xs text-gray-400">
                      Storage capacity
                    </p>

                    <p className="mt-1 font-medium">
                      {simulation.batteryCapacity.toLocaleString()} kWh
                    </p>

                  </div>

                </div>

              </div>

              {/* ASSESSMENT */}
              <div className="rounded-3xl border border-black/10 bg-[#17211b] p-6 text-white">

                <p className="text-sm font-medium">
                  System assessment
                </p>

                <div className="mt-6">

                  <div className="flex items-center gap-3">

                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10">

                      {supplyReliability >= 99 ? (
                        <Activity size={18} />
                      ) : (
                        <AlertTriangle size={18} />
                      )}

                    </div>

                    <div>

                      <p className="font-medium">
                        {systemStatus}
                      </p>

                      <p className="mt-1 text-xs text-white/50">
                        Based on the simulated configuration
                      </p>

                    </div>

                  </div>

                  <div className="mt-7 border-t border-white/10 pt-5">

                    <p className="text-xs leading-5 text-white/50">
                      This model provides a simplified representation
                      of decentralised energy-system behaviour.
                      Results should be interpreted as scenario-level
                      estimates rather than detailed engineering
                      design outputs.
                    </p>

                  </div>

                </div>

              </div>

            </div>

            {/* AI RECOMMENDATIONS */}
            <div className="mt-6 rounded-3xl border border-black/10 bg-[#e9ede7] p-6 sm:p-8">

              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">

                <div>

                  <div className="flex items-center gap-2">

                    <Sparkles size={18} />

                    <p className="text-xs font-medium uppercase tracking-[0.16em] text-gray-500">
                      Energy intelligence
                    </p>

                  </div>

                  <h3 className="mt-2 text-2xl font-semibold">
                    AI energy recommendations
                  </h3>

                  <p className="mt-2 max-w-2xl text-sm leading-6 text-gray-500">
                    Recommendations generated from the simulated
                    energy balance and current system configuration.
                  </p>

                </div>

                <div className="rounded-full border border-black/10 bg-white px-4 py-2 text-xs text-gray-500">
                  Scenario analysis
                </div>

              </div>

              <div className="mt-6 grid gap-4 lg:grid-cols-3">

                {recommendations.map((recommendation, index) => {

                  const isHigh =
                    recommendation.priority === "High"

                  const isLow =
                    recommendation.priority === "Low"

                  return (
                    <div
                      key={`${recommendation.type}-${index}`}
                      className="rounded-2xl border border-black/10 bg-white p-5"
                    >

                      <div className="flex items-start justify-between gap-4">

                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#f0f2ed]">

                          {recommendation.type === "storage" && (
                            <Battery size={19} />
                          )}

                          {recommendation.type === "solar" && (
                            <Sun size={19} />
                          )}

                          {recommendation.type === "wind" && (
                            <Wind size={19} />
                          )}

                          {recommendation.type === "grid" && (
                            <Zap size={19} />
                          )}

                          {recommendation.type === "balanced" && (
                            <ShieldCheck size={19} />
                          )}

                        </div>

                        <span
                          className={`rounded-full px-2.5 py-1 text-[10px] font-medium uppercase tracking-wide ${
                            isHigh
                              ? "bg-red-50 text-red-600"
                              : isLow
                                ? "bg-green-50 text-green-600"
                                : "bg-amber-50 text-amber-600"
                          }`}
                        >
                          {recommendation.priority}
                        </span>

                      </div>

                      <h4 className="mt-5 text-base font-semibold">
                        {recommendation.title}
                      </h4>

                      <p className="mt-2 text-sm leading-6 text-gray-500">
                        {recommendation.description}
                      </p>

                      <div className="mt-5 border-t border-black/10 pt-4">

                        <div className="flex items-start gap-2">

                          <TrendingUp
                            size={15}
                            className="mt-0.5 shrink-0"
                          />

                          <p className="text-xs leading-5 text-gray-500">
                            {recommendation.impact}
                          </p>

                        </div>

                      </div>

                    </div>
                  )
                })}

              </div>

              <div className="mt-5 rounded-2xl border border-black/10 bg-white/60 px-5 py-4">

                <p className="text-xs leading-5 text-gray-500">
                  Recommendations are generated from the current
                  scenario and should be treated as decision-support
                  guidance rather than detailed engineering advice.
                </p>

              </div>

            </div>

            {/* ENERGY BALANCE CHART */}
            <div className="mt-6 rounded-3xl border border-black/10 bg-white p-6 sm:p-8">

              <div className="mb-8">

                <p className="text-sm font-medium">
                  Energy balance
                </p>

                <p className="mt-1 text-xs text-gray-400">
                  Renewable generation and community demand
                  across the simulated 24-hour period.
                </p>

              </div>

              <div className="h-[400px] w-full">

                <ResponsiveContainer
                  width="100%"
                  height="100%"
                >

                  <LineChart
                    data={simulation.hourlyData}
                    margin={{
                      top: 10,
                      right: 10,
                      left: 0,
                      bottom: 10,
                    }}
                  >

                    <CartesianGrid
                      strokeDasharray="3 3"
                      stroke="#e5e7e3"
                    />

                    <XAxis
                      dataKey="label"
                      tick={{ fontSize: 11 }}
                      tickLine={false}
                      axisLine={false}
                    />

                    <YAxis
                      tick={{ fontSize: 11 }}
                      tickLine={false}
                      axisLine={false}
                      width={50}
                    />

                    <Tooltip />

                    <Line
                      type="monotone"
                      dataKey="solar"
                      name="Solar"
                      stroke="#d97706"
                      strokeWidth={2}
                      dot={false}
                    />

                    <Line
                      type="monotone"
                      dataKey="wind"
                      name="Wind"
                      stroke="#64748b"
                      strokeWidth={2}
                      dot={false}
                    />

                    <Line
                      type="monotone"
                      dataKey="demand"
                      name="Demand"
                      stroke="#17211b"
                      strokeWidth={2.5}
                      dot={false}
                    />

                  </LineChart>

                </ResponsiveContainer>

              </div>

            </div>

            {/* BATTERY CHART */}
            <div className="mt-6 rounded-3xl border border-black/10 bg-white p-6 sm:p-8">

              <div className="mb-8">

                <p className="text-sm font-medium">
                  Battery state of charge
                </p>

                <p className="mt-1 text-xs text-gray-400">
                  Evolution of stored energy throughout the
                  simulation.
                </p>

              </div>

              <div className="h-[300px] w-full">

                <ResponsiveContainer
                  width="100%"
                  height="100%"
                >

                  <AreaChart
                    data={simulation.hourlyData}
                    margin={{
                      top: 10,
                      right: 10,
                      left: 0,
                      bottom: 10,
                    }}
                  >

                    <CartesianGrid
                      strokeDasharray="3 3"
                      stroke="#e5e7e3"
                    />

                    <XAxis
                      dataKey="label"
                      tick={{ fontSize: 11 }}
                      tickLine={false}
                      axisLine={false}
                    />

                    <YAxis
                      tick={{ fontSize: 11 }}
                      tickLine={false}
                      axisLine={false}
                      width={50}
                    />

                    <Tooltip />

                    <Area
                      type="monotone"
                      dataKey="battery"
                      name="Battery"
                      stroke="#17211b"
                      fill="#dfe5df"
                    />

                  </AreaChart>

                </ResponsiveContainer>

              </div>

            </div>

          </section>
        )}

      </main>

    </div>
  )
}

export default Designer