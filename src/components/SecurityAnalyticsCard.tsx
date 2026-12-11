import { Camera, Eye, ShieldAlert, Users } from 'lucide-react';
import type { PropertyAnalytics } from '../types/homesight';

interface SecurityAnalyticsCardProps {
  analytics: PropertyAnalytics | null;
}

const MODE_LABELS: Record<string, string> = {
  armed_night: 'Armed · Night',
  armed_away: 'Armed · Away',
  disarmed: 'Disarmed',
};

export function SecurityAnalyticsCard({ analytics }: SecurityAnalyticsCardProps) {
  const data = analytics;

  return (
    <div className="bg-[#121417] border border-[#1E2025] rounded-2xl p-4">
      {/* Header */}
      <div className="flex items-center justify-between gap-3 mb-3">
        <h2 className="text-sm font-semibold text-white">Security Posture</h2>
        <span
          className={`text-[11px] font-medium px-2 py-0.5 rounded-full border ${
            data?.property.securityMode === 'disarmed'
              ? 'text-[#F59E0B] border-[#F59E0B]/30 bg-[#F59E0B]/10'
              : 'text-[#34D399] border-[#34D399]/30 bg-[#34D399]/10'
          }`}
        >
          {MODE_LABELS[data?.property.securityMode ?? ''] ?? 'Unknown'}
        </span>
      </div>

      {/* KPI tiles */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        <div className="rounded-xl bg-[#0D0F12] border border-[#24272E] p-3">
          <div className="flex items-center gap-1.5 text-[11px] font-medium text-[#6B7280]">
            <Camera className="w-3.5 h-3.5" />
            Cameras
          </div>
          <div className="text-[22px] font-semibold text-white mt-1 leading-tight">
            {data?.cameras.total ?? 0}
          </div>
          <div
            className={`text-[10.5px] mt-0.5 ${
              (data?.cameras.needingAttention ?? 0) > 0 ? 'text-[#F25C19]' : 'text-[#34D399]'
            }`}
          >
            {(data?.cameras.needingAttention ?? 0) > 0
              ? `${data!.cameras.needingAttention} need attention`
              : 'all clear'}
          </div>
        </div>

        <div className="rounded-xl bg-[#0D0F12] border border-[#24272E] p-3">
          <div className="flex items-center gap-1.5 text-[11px] font-medium text-[#6B7280]">
            <ShieldAlert className="w-3.5 h-3.5" />
            Active
          </div>
          <div className="text-[22px] font-semibold text-white mt-1 leading-tight">
            {data?.events.activeCount ?? 0}
          </div>
          <div className="text-[10.5px] text-[#6B7280] mt-0.5">
            of {data?.events.recentCount ?? 0} recent
          </div>
        </div>

        <div className="rounded-xl bg-[#0D0F12] border border-[#24272E] p-3">
          <div className="flex items-center gap-1.5 text-[11px] font-medium text-[#6B7280]">
            <Eye className="w-3.5 h-3.5" />
            Recognised
          </div>
          <div className="text-[22px] font-semibold text-white mt-1 leading-tight">
            {data?.events.recognised ?? 0}
          </div>
          <div className="text-[10.5px] text-[#6B7280] mt-0.5">
            {data?.events.unknown ?? 0} unknown
          </div>
        </div>

        <div className="rounded-xl bg-[#0D0F12] border border-[#24272E] p-3">
          <div className="flex items-center gap-1.5 text-[11px] font-medium text-[#6B7280]">
            <Users className="w-3.5 h-3.5" />
            Home
          </div>
          <div className="text-[22px] font-semibold text-white mt-1 leading-tight">
            {data?.residents.home ?? 0}
          </div>
          <div className="text-[10.5px] text-[#6B7280] mt-0.5">
            {data?.residents.away ?? 0} away
          </div>
        </div>
      </div>

      {/* After-dark activity */}
      {data && (
        <div className="mt-3 pt-3 border-t border-[#1E2025] flex items-center justify-between gap-3">
          <div className="text-[11.5px] text-[#6B7280]">
            After-dark activity:{' '}
            <span className="text-white font-medium">{data.afterDark.tonightTotal}</span>{' '}
            vs baseline {data.afterDark.baselineTotal}
          </div>
          <div
            className={`text-[11.5px] font-medium ${
              data.afterDark.spikePct > 0 ? 'text-[#F25C19]' : 'text-[#34D399]'
            }`}
          >
            {data.afterDark.spikePct > 0 ? '+' : ''}
            {data.afterDark.spikePct}% tonight
          </div>
        </div>
      )}

      {!data && (
        <p className="text-[11.5px] text-[#6B7280] mt-3">
          Analytics appear once a property is selected and ingests perimeter events.
        </p>
      )}
    </div>
  );
}
