import type { PropertyAnalytics, PropertyFullState } from '../types/homesight';

// Derive the same security-posture aggregates as the server analytics endpoint
// from an in-memory property snapshot. Used for demo mode and to keep the
// posture card fresh between socket-driven state updates.
export function buildPropertyAnalytics(state: PropertyFullState): PropertyAnalytics {
  const { property, cameras, residents, events, afterDarkStats } = state;

  const cameraStatusCounts = new Map<string, number>();
  for (const camera of cameras) {
    cameraStatusCounts.set(camera.status, (cameraStatusCounts.get(camera.status) ?? 0) + 1);
  }

  const recognised = events.filter((event) => event.recognitionStatus === 'recognised').length;
  const residentsHome = residents.filter((resident) => resident.isHome).length;
  const baselineTotal = afterDarkStats.reduce((sum, slot) => sum + slot.baselineValue, 0);
  const tonightTotal = afterDarkStats.reduce((sum, slot) => sum + slot.tonightValue, 0);

  return {
    property: {
      id: property.id,
      name: property.name,
      securityMode: property.securityMode,
    },
    cameras: {
      total: cameras.length,
      needingAttention: cameras.filter((camera) => camera.status !== 'clear').length,
      statusDistribution: [...cameraStatusCounts.entries()]
        .map(([status, count]) => ({ status, count }))
        .sort((a, b) => b.count - a.count || a.status.localeCompare(b.status)),
    },
    events: {
      recentCount: events.length,
      activeCount: events.filter((event) => event.status === 'active').length,
      recognised,
      unknown: events.length - recognised,
      avgConfidence: events.length
        ? Math.round(events.reduce((sum, event) => sum + event.matchConfidence, 0) / events.length)
        : 0,
    },
    residents: {
      total: residents.length,
      home: residentsHome,
      away: residents.length - residentsHome,
    },
    afterDark: {
      baselineTotal,
      tonightTotal,
      spikePct:
        baselineTotal > 0
          ? Math.round(((tonightTotal - baselineTotal) / baselineTotal) * 1000) / 10
          : 0,
    },
    generatedAt: new Date().toISOString(),
  };
}
