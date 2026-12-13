import { Camera, Wifi, WifiOff, AlertTriangle } from 'lucide-react';
import type { CameraHealthSummary } from '../types/homesight';

interface CameraHealthCardProps {
  health: CameraHealthSummary | null;
}

const HEALTH_STYLES = {
  healthy: 'text-[#34D399] border-[#34D399]/30 bg-[#34D399]/10',
  attention: 'text-[#F59E0B] border-[#F59E0B]/30 bg-[#F59E0B]/10',
  offline: 'text-[#F25C19] border-[#F25C19]/30 bg-[#F25C19]/10',
} as const;

export function CameraHealthCard({ health }: CameraHealthCardProps) {
  const data = health;

  return (
    <div className="bg-[#121417] border border-[#1E2025] rounded-2xl p-4">
      <div className="flex items-center justify-between gap-3 mb-3">
        <div className="flex items-center gap-2">
          <Camera className="w-4 h-4 text-[#F25C19]" />
          <h2 className="text-sm font-semibold text-white">Camera Health</h2>
        </div>
        <span className="text-[11px] text-[#6B7280]">
          {data?.online ?? 0}/{data?.total ?? 0} online
        </span>
      </div>

      <div className="grid grid-cols-3 gap-2.5">
        <div className="rounded-xl bg-[#0D0F12] border border-[#24272E] p-3">
          <div className="flex items-center gap-1.5 text-[11px] font-medium text-[#6B7280]">
            <Wifi className="w-3.5 h-3.5" />
            Healthy
          </div>
          <div className="text-[22px] font-semibold text-white mt-1 leading-tight">
            {data?.healthy ?? 0}
          </div>
        </div>
        <div className="rounded-xl bg-[#0D0F12] border border-[#24272E] p-3">
          <div className="flex items-center gap-1.5 text-[11px] font-medium text-[#6B7280]">
            <AlertTriangle className="w-3.5 h-3.5" />
            Stale
          </div>
          <div className="text-[22px] font-semibold text-white mt-1 leading-tight">
            {data?.stale ?? 0}
          </div>
        </div>
        <div className="rounded-xl bg-[#0D0F12] border border-[#24272E] p-3">
          <div className="flex items-center gap-1.5 text-[11px] font-medium text-[#6B7280]">
            <WifiOff className="w-3.5 h-3.5" />
            Offline
          </div>
          <div className="text-[22px] font-semibold text-white mt-1 leading-tight">
            {data?.offline ?? 0}
          </div>
        </div>
      </div>

      <ul className="mt-3 space-y-1.5">
        {(data?.cameras ?? []).map((camera) => (
          <li
            key={camera.id}
            className="flex items-center gap-2.5 rounded-lg bg-[#0D0F12] border border-[#24272E] px-3 py-2"
          >
            <span
              className={`inline-flex items-center gap-1 text-[10.5px] font-medium px-2 py-0.5 rounded-full border ${HEALTH_STYLES[camera.health]}`}
            >
              {camera.health}
            </span>
            <span className="text-[12px] text-white truncate">{camera.name}</span>
            <span className="ml-auto text-[10.5px] text-[#6B7280] whitespace-nowrap">
              {new Date(camera.lastSeenAt).toISOString().slice(11, 16)} UTC
            </span>
          </li>
        ))}
        {(data?.cameras.length ?? 0) === 0 && (
          <li className="text-[11.5px] text-[#6B7280]">
            No cameras registered for this property yet.
          </li>
        )}
      </ul>
    </div>
  );
}
