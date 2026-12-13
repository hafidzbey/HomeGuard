import type {
  AfterDarkAnomalyReport,
  AfterDarkStatRecord,
  CameraHealthSummary,
  PropertyAnalytics,
  PropertyFullState,
} from '../types/homesight';

const STALE_AFTER_MS = 5 * 60 * 1000;

interface CameraHealthSource {
  id: number;
  slug: string;
  name: string;
  status: string;
  updatedAt: string | Date;
}

export function summarizeCameraHealth(
  cameraList: CameraHealthSource[],
  nowMs: number = Date.now(),
): CameraHealthSummary {
  const cameras = cameraList.map((camera) => {
    const lastSeenMs = new Date(camera.updatedAt).getTime();
    const isStale = !Number.isFinite(lastSeenMs) || nowMs - lastSeenMs > STALE_AFTER_MS;
    const isOnline = camera.status !== 'offline';
    const health: 'healthy' | 'attention' | 'offline' =
      camera.status === 'offline' ? 'offline' : isStale ? 'attention' : 'healthy';
    return {
      id: camera.id,
      slug: camera.slug,
      name: camera.name,
      status: camera.status,
      lastSeenAt: new Date(camera.updatedAt).toISOString(),
      isOnline,
      isStale,
      health,
    };
  });

  return {
    total: cameras.length,
    online: cameras.filter((camera) => camera.isOnline).length,
    offline: cameras.filter((camera) => !camera.isOnline).length,
    stale: cameras.filter((camera) => camera.isStale).length,
    healthy: cameras.filter((camera) => camera.health === 'healthy').length,
    attention: cameras.filter((camera) => camera.health === 'attention').length,
    cameras,
    generatedAt: new Date(nowMs).toISOString(),
  };
}

export function buildCameraHealth(
  state: PropertyFullState,
  nowMs: number = Date.now(),
): CameraHealthSummary {
  return summarizeCameraHealth(state.cameras, nowMs);
}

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

export function buildAfterDarkAnomalies(
  propertyId: number,
  slots: AfterDarkStatRecord[],
  threshold = 1.5,
): AfterDarkAnomalyReport {
  const anomalies = slots
    .filter((slot) => slot.tonightValue > slot.baselineValue && slot.tonightValue > 0)
    .map((slot) => {
      const ratio =
        slot.baselineValue > 0
          ? Math.round((slot.tonightValue / slot.baselineValue) * 100) / 100
          : slot.tonightValue;
      return {
        cameraSlug: slot.cameraSlug,
        hourLabel: slot.hourLabel,
        baselineValue: slot.baselineValue,
        tonightValue: slot.tonightValue,
        delta: slot.tonightValue - slot.baselineValue,
        ratio,
      };
    })
    .filter((slot) => slot.ratio >= threshold)
    .sort((a, b) => b.ratio - a.ratio || b.delta - a.delta);

  return {
    propertyId,
    threshold,
    anomalies,
    generatedAt: new Date().toISOString(),
  };
}
