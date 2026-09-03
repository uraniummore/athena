"use client"

import { BodyChart, FRONT_MUSCLES, ViewSide, type BodyState } from "body-muscles"
import { useEffect, useRef, useState } from "react"


const MUSCLE_IDS = {
  face: ["face"],
  head: ["head"],
  neck: ["neck-right", "neck-left"],
  torso: [
    "shoulder-front-left", "shoulder-side-left",
    "shoulder-front-right", "shoulder-side-right",
    "chest-upper-left", "chest-lower-left",
    "chest-upper-right", "chest-lower-right",
    "serratus-anterior-left", "serratus-anterior-right",
    "obliques-left", "obliques-right",
    "abs-upper-left", "abs-upper-right",
    "abs-lower-left", "abs-lower-right",
    "hip-flexor-left", "hip-flexor-right",
  ],
  arms: [
    "biceps-left", "forearm-left", "elbow-left", "hand-left",
    "biceps-right", "forearm-right", "elbow-right", "hand-right",
  ],
  legs: [
    "quads-left", "adductors-left", "knee-left", "tibialis-anterior-left", "foot-left",
    "quads-right", "adductors-right", "knee-right", "tibialis-anterior-right", "foot-right",
  ],
}


type Zone = keyof typeof MUSCLE_IDS

// ─── Zone colours ─────────────────────────────────────────────────────────────

const ZONE_COLORS: Record<Zone, string> = {
  head:  "#a78bfa",
  face:  "#c4b5fd",
  neck:  "#818cf8",
  torso: "#38bdf8",
  arms:  "#34d399",
  legs:  "#fb923c",
}

// muscle name (SVG <title> text) → zone colour — built once at module load
const NAME_TO_COLOR = new Map(
  FRONT_MUSCLES.map(({ id, name }) => {
    const zone = (Object.entries(MUSCLE_IDS) as [Zone, string[]][])
      .find(([, ids]) => ids.includes(id))?.[0]
    return [name, zone ? ZONE_COLORS[zone] : null] as const
  }),
)

function applyZoneColors(container: HTMLElement) {
  container.querySelectorAll<SVGPathElement>(".body-chart-muscle").forEach(path => {
    const color = NAME_TO_COLOR.get(path.querySelector("title")?.textContent ?? "")
    if (color) path.style.fill = color
  })
}

const buildBodyState = (coverage: Record<Zone, number>): BodyState =>
  Object.assign(
    {},
    ...Object.entries(coverage).map(([zone, pct]) =>
      Object.fromEntries(
        MUSCLE_IDS[zone as Zone].map(id => [id, { intensity: pct / 10, selected: false }])
        ,
      ),
    ),
  ) as BodyState

type CharacterBodyProps = {
    coverage: {
        head: number,
        face: number,
        neck: number,
        torso: number,
        arms: number,
        legs: number,
    },
    durability: {
        head: {
            current: number,
            max: number,
        },
        torso: {
            current: number,
            max: number,
        }
    }
}

export function CharacterBody({ coverage, durability }: CharacterBodyProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const chartRef = useRef<BodyChart | null>(null)

  const [bodyState, setBodyState] = useState<BodyState>(() => buildBodyState(coverage))

  useEffect(() => {
    if (!containerRef.current) return
    chartRef.current = new BodyChart(containerRef.current, {
      view: ViewSide.FRONT,
      bodyState,
    })
    applyZoneColors(containerRef.current)
    return () => chartRef.current?.destroy()
    // bodyState intentionally omitted: chart is initialised once; updates go through the second effect
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    chartRef.current?.update({
      bodyState: bodyState,
    })
  }, [bodyState])

  return <div ref={containerRef} className="pointer-events-none w-1/2 grayscale" />
}
