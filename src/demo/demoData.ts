import type { AuthUser, PropertyFullState } from '../types/homesight';
import camSidePassage from '../assets/images/cam_side_passage_1795348556055.jpg';
import camDriveway from '../assets/images/cam_driveway_ir_1795348557015.jpg';
import camLivingRoom from '../assets/images/cam_living_room_1795348556746.jpg';
import camSidePerson from '../assets/images/cam_side_person_1795348556430.jpg';
import avatarEmma from '../assets/images/avatar_emma_novak_1795348557956.jpg';
import avatarPeter from '../assets/images/avatar_peter_novak_1795348556691.jpg';
import avatarDaniel from '../assets/images/avatar_daniel_novak_1795348557093.jpg';

/**
 * Frontend-only visitor demo. These credentials are invented for the demo
 * login shown on the sign-in screen; they are not a real backend account
 * and never reach the API. Demo mode renders the sample data below so
 * visitors can explore the dashboard when no backend is connected.
 */
export const DEMO_EMAIL = 'demo@homeguard.local';
export const DEMO_PASSWORD = 'demo1234';
export const DEMO_TOKEN = 'demo-frontend-only';

export const demoUser: AuthUser = {
  id: 0,
  email: DEMO_EMAIL,
  name: 'Demo Visitor',
  role: 'demo',
};

const now = new Date().toISOString();
const enteredAt = '2026-11-22T23:38:00Z';

export function getDemoState(): PropertyFullState {
  const activeEvent = {
    id: 1,
    externalEventId: 'demo-evt-1',
    propertyId: 1,
    cameraSlug: 'side_passage',
    title: 'Unknown person in the side passage (demo sample)',
    personLabel: 'Unknown person',
    recognitionStatus: 'not_recognised' as const,
    matchConfidence: 94,
    enteredAt,
    snapshotUrl: camSidePerson,
    status: 'active' as const,
    autoAlertAt: null,
    gateOpenedAt: enteredAt,
    gateLabel: 'Side gate opened',
    createdAt: enteredAt,
  };

  return {
    property: {
      id: 1,
      slug: '27-alder-road-demo',
      name: '27 Alder Road (demo)',
      securityMode: 'armed_night',
      autoAlertSeconds: 45,
      createdAt: now,
    },
    cameras: [
      {
        id: 1,
        propertyId: 1,
        slug: 'side_passage',
        name: 'Side passage',
        status: 'person_in_view',
        positionX: -3.55,
        positionY: 2.35,
        positionZ: -2.0,
        staticImagePath: camSidePassage,
        personBoxJson: { x: 0.56, y: 0.16, w: 0.12, h: 0.68 },
        updatedAt: now,
      },
      {
        id: 2,
        propertyId: 1,
        slug: 'driveway',
        name: 'Driveway',
        status: 'clear',
        positionX: 3.55,
        positionY: 2.55,
        positionZ: 2.5,
        staticImagePath: camDriveway,
        personBoxJson: null,
        updatedAt: now,
      },
      {
        id: 3,
        propertyId: 1,
        slug: 'living_room',
        name: 'Living room',
        status: 'clear',
        positionX: 0.8,
        positionY: 2.2,
        positionZ: 1.5,
        staticImagePath: camLivingRoom,
        personBoxJson: null,
        updatedAt: now,
      },
    ],
    residents: [
      {
        id: 1,
        propertyId: 1,
        slug: 'emma-novak',
        name: 'Emma Novak',
        locationLabel: 'Upstairs bedroom',
        isHome: true,
        distanceKm: null,
        alertStatus: 'sent',
        avatarUrl: avatarEmma,
        marker3dJson: { x: -1.1, y: 3.4, z: 2.85 },
        updatedAt: now,
      },
      {
        id: 2,
        propertyId: 1,
        slug: 'peter-novak',
        name: 'Peter Novak',
        locationLabel: 'Guest room',
        isHome: true,
        distanceKm: null,
        alertStatus: 'sent',
        avatarUrl: avatarPeter,
        marker3dJson: null,
        updatedAt: now,
      },
      {
        id: 3,
        propertyId: 1,
        slug: 'daniel-novak',
        name: 'Daniel Novak',
        locationLabel: 'You, 14 km away',
        isHome: false,
        distanceKm: 14,
        alertStatus: 'none',
        avatarUrl: avatarDaniel,
        marker3dJson: null,
        updatedAt: now,
      },
    ],
    events: [
      activeEvent,
      {
        id: 2,
        externalEventId: 'demo-evt-2',
        propertyId: 1,
        cameraSlug: 'driveway',
        title: 'Resident recognised in the driveway (demo sample)',
        personLabel: 'Emma Novak',
        recognitionStatus: 'recognised',
        matchConfidence: 98,
        enteredAt: '2026-11-22T21:12:00Z',
        snapshotUrl: camDriveway,
        status: 'marked_safe',
        autoAlertAt: null,
        gateOpenedAt: null,
        gateLabel: null,
        createdAt: '2026-11-22T21:12:00Z',
      },
    ],
    activeEvent,
    trajectory: [
      { id: 1, eventId: 1, recordedAt: '2026-11-22T23:37:50Z', x: -2.6, y: 0.14, z: 5.5, label: null, cameraDetected: false },
      { id: 2, eventId: 1, recordedAt: '2026-11-22T23:38:00Z', x: -3.5, y: 0.14, z: 4.1, label: 'Side gate opened', cameraDetected: false },
      { id: 3, eventId: 1, recordedAt: '2026-11-22T23:38:45Z', x: -4.25, y: 0.14, z: 2.35, label: null, cameraDetected: false },
      { id: 4, eventId: 1, recordedAt: '2026-11-22T23:39:30Z', x: -4.35, y: 0.14, z: 1.25, label: null, cameraDetected: true },
      { id: 5, eventId: 1, recordedAt: '2026-11-22T23:40:10Z', x: -4.35, y: 0.14, z: -0.35, label: null, cameraDetected: true },
      { id: 6, eventId: 1, recordedAt: '2026-11-22T23:40:42Z', x: -4.35, y: 0.14, z: -1.45, label: null, cameraDetected: true },
    ],
    notes: [
      {
        id: 1,
        eventId: 1,
        authorUserId: null,
        authorName: 'Demo Visitor',
        note: 'Demo sample note — no live backend is connected.',
        createdAt: now,
      },
    ],
    afterDarkStats: [
      ['18:00', 2, 0], ['18:30', 5, 0], ['19:00', 8, 0], ['19:30', 8, 0],
      ['20:00', 6, 0], ['20:30', 6, 0], ['21:00', 5, 0], ['21:30', 4, 0],
      ['22:00', 3, 0], ['22:30', 2, 0], ['23:00', 0, 0], ['23:38', 0, 7],
      ['00:00', 0, 0], ['01:00', 0, 0], ['02:00', 0, 0], ['03:00', 0, 0],
      ['04:00', 0, 0], ['05:00', 1, 0], ['05:30', 1, 0], ['06:00', 2, 0],
    ].map(([hourLabel, baselineValue, tonightValue], i) => ({
      id: i + 1,
      propertyId: 1,
      cameraSlug: 'side_passage',
      slotIndex: i,
      hourLabel: hourLabel as string,
      baselineValue: baselineValue as number,
      tonightValue: tonightValue as number,
      highlightLabel: hourLabel === '23:38' ? 'Tonight 23:38' : null,
    })),
  };
}
