import * as React from "react"
import { MapPin, Radio } from "lucide-react"
import {
  Marker,
  MarkerIcon,
  MarkerLabel,
  MarkerPin,
} from "@/registry/components/ui/marker"

export function MarkerDemo() {
  const [selectedPin, setSelectedPin] = React.useState(1)

  return (
    <div className="flex flex-col items-center gap-6 p-4">
      <div className="flex flex-wrap items-center justify-center gap-2">
        <Marker variant="success" pulse>
          <MarkerLabel>Live</MarkerLabel>
        </Marker>
        <Marker variant="primary">
          <MarkerIcon>
            <MapPin />
          </MarkerIcon>
          <MarkerLabel>San Francisco</MarkerLabel>
        </Marker>
        <Marker variant="warning">
          <MarkerIcon>
            <Radio />
          </MarkerIcon>
          <MarkerLabel>Degraded</MarkerLabel>
        </Marker>
        <Marker variant="destructive">
          <MarkerLabel>Offline</MarkerLabel>
        </Marker>
      </div>

      <div className="flex items-center gap-4">
        {[1, 2, 3].map((id) => (
          <button
            key={id}
            type="button"
            onClick={() => setSelectedPin(id)}
            className="cursor-pointer"
          >
            <MarkerPin active={selectedPin === id}>{id}</MarkerPin>
          </button>
        ))}
      </div>
    </div>
  )
}
