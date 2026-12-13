import { MoonStar } from 'lucide-react';
import type { AfterDarkAnomalyReport } from '../types/homesight';

interface AfterDarkAnomalyCardProps {
  report: AfterDarkAnomalyReport | null;
}

export function AfterDarkAnomalyCard({ report }: AfterDarkAnomalyCardProps) {
  const anomalies = report?.anomalies ?? [];

  return (
    <div className="bg-[#121417] border border-[#1E2025] rounded-2xl p-4">
      <div className="flex items-center justify-between gap-3 mb-3">
        <div className="flex items-center gap-2">
          <MoonStar className="w-4 h-4 text-[#F25C19]" />
          <h2 className="text-sm font-semibold text-white">After-dark Anomalies</h2>
        </div>
        <span className="text-[11px] text-[#6B7280]">
          ≥ {report?.threshold ?? 1.5}× baseline
        </span>
      </div>

      {anomalies.length === 0 ? (
        <p className="text-[11.5px] text-[#6B7280]">
          No unusual night activity — every slot is within its normal baseline.
        </p>
      ) : (
        <ul className="space-y-1.5">
          {anomalies.slice(0, 5).map((anomaly) => (
            <li
              key={`${anomaly.cameraSlug}-${anomaly.hourLabel}`}
              className="flex items-center gap-2.5 rounded-lg bg-[#0D0F12] border border-[#24272E] px-3 py-2"
            >
              <span className="text-[11px] font-medium text-[#F25C19] whitespace-nowrap">
                {anomaly.ratio}×
              </span>
              <span className="text-[12px] text-white truncate">
                {anomaly.cameraSlug.replace(/_/g, ' ')}
              </span>
              <span className="text-[11px] text-[#6B7280] whitespace-nowrap">
                {anomaly.hourLabel}
              </span>
              <span className="ml-auto text-[11px] text-[#9CA3AF] whitespace-nowrap">
                {anomaly.baselineValue} → {anomaly.tonightValue}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
