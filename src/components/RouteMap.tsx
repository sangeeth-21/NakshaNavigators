import { Plane, Ship } from 'lucide-react'
import { prefersReducedMotion } from '../motion'
import { WORLD_DOTS } from '../worldDots'

// [longitude, latitude]
const PORTS = {
  LAX: [-118.4, 33.9],
  JFK: [-73.8, 40.6],
  GRU: [-46.5, -23.4],
  LHR: [-0.5, 51.5],
  CPT: [18.6, -34],
  DXB: [55.4, 25.3],
  BOM: [72.9, 19.1],
  SIN: [104, 1.4],
  PVG: [121.8, 31.1],
  SYD: [151.2, -33.9],
} as const

type Port = keyof typeof PORTS

const ROUTES: [Port, Port][] = [
  ['JFK', 'LHR'],
  ['LHR', 'DXB'],
  ['DXB', 'SIN'],
  ['SIN', 'PVG'],
  ['LAX', 'JFK'],
  ['JFK', 'GRU'],
  ['DXB', 'BOM'],
  ['LHR', 'CPT'],
  ['SIN', 'SYD'],
  ['LAX', 'PVG'],
  ['BOM', 'SIN'],
]

const project = (port: Port) => {
  const [lon, lat] = PORTS[port]
  return [((lon + 180) / 360) * 1000, ((90 - lat) / 180) * 500]
}

const arc = (from: Port, to: Port) => {
  const [x1, y1] = project(from)
  const [x2, y2] = project(to)
  const lift = Math.hypot(x2 - x1, y2 - y1) * 0.28
  return `M${x1} ${y1}Q${(x1 + x2) / 2} ${(y1 + y2) / 2 - lift} ${x2} ${y2}`
}

const chip =
  'glass-navy flex items-center gap-2 rounded-full px-3 py-1.5 text-xs whitespace-nowrap text-white sm:absolute sm:-translate-x-1/2 sm:-translate-y-1/2'

export function RouteMap() {
  const animate = !prefersReducedMotion()
  return (
    <div className="relative">
      <svg
        viewBox="20 20 960 400"
        className="h-auto w-full"
        role="img"
        aria-label="World map of air and sea freight routes between ten major hubs"
      >
        <path d={WORLD_DOTS} stroke="#48cae4" strokeOpacity="0.32" strokeWidth="3.4" strokeLinecap="round" />
        {ROUTES.map(([from, to], i) => {
          const d = arc(from, to)
          return (
            <g key={from + to}>
              <path d={d} fill="none" stroke="#00b4d8" strokeWidth="1.6" />
              {animate && (
                <circle r="3.5" fill="#fff">
                  <animateMotion dur={`${5 + (i % 4)}s`} begin={`${i * 0.5}s`} repeatCount="indefinite" path={d} />
                </circle>
              )}
            </g>
          )
        })}
        {(Object.keys(PORTS) as Port[]).map((port) => {
          const [x, y] = project(port)
          return (
            <g key={port}>
              <circle cx={x} cy={y} r="10" fill="#00b4d8" fillOpacity="0.25" />
              <circle cx={x} cy={y} r="4" fill="#fff" />
              <text x={x} y={y + 24} textAnchor="middle" fill="#fff" fontSize="14" fontWeight="600" className="max-sm:hidden">
                {port}
              </text>
            </g>
          )
        })}
      </svg>
      {/* Pinned to their routes from sm up; on phones they sit in a row under the map. */}
      <div className="mt-4 flex justify-center gap-3 sm:contents">
        <div className={`${chip} top-[11%] left-1/2`}>
          <Plane className="size-3.5 text-teal-light" /> Air 32h
        </div>
        <div className={`${chip} top-[43%] left-[52.7%]`}>
          <Ship className="size-3.5 text-teal-light" /> Sea 18d
        </div>
      </div>
    </div>
  )
}
