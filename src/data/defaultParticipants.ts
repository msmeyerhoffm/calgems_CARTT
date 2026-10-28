/**
 * Default Classroom Attendees & Roster
 * Represents certified Field Engineers and geologists across training districts.
 */

import { Participant, ClassroomSession } from '../types/cartt';

export const DEFAULT_PARTICIPANTS: Participant[] = [
  {
    id: 'fe_marcus_vance',
    name: 'Marcus Vance, PE',
    email: 'm.vance@wellcontrol.training',
    title: 'Field Engineer (FE)',
    district: 'Inland / Bakersfield',
    avatarColor: '#3B7EA1',
    spatialMode: 'camera-ar',
    currentStepIndex: 2,
    totalSteps: 7,
    status: 'online-ar',
    scorePercent: 94,
    drawdownPassed: true,
    lastActive: 'Active now',
    wellheadPsi: 2950,
    accumulatorPsi: 1980,
    faultInjected: null
  },
  {
    id: 'aoge_elena_rostova',
    name: 'Elena Rostova',
    email: 'e.rostova@wellcontrol.training',
    title: 'Associate Oil & Gas Eng (AOGE)',
    district: 'Coastal / Orcutt',
    avatarColor: '#00B0DA',
    spatialMode: 'webxr-vr',
    currentStepIndex: 4,
    totalSteps: 7,
    status: 'online-vr',
    scorePercent: 98,
    drawdownPassed: true,
    lastActive: 'Active now',
    wellheadPsi: 2940,
    accumulatorPsi: 1700,
    faultInjected: null
  },
  {
    id: 'fi_david_chen',
    name: 'David Chen',
    email: 'd.chen@wellcontrol.training',
    title: 'Field Compliance Inspector',
    district: 'Southern / Long Beach',
    avatarColor: '#FDB515',
    spatialMode: 'studio',
    currentStepIndex: 3,
    totalSteps: 7,
    status: 'online-studio',
    scorePercent: 88,
    drawdownPassed: false,
    lastActive: '1m ago',
    wellheadPsi: 2980,
    accumulatorPsi: 1810,
    faultInjected: null
  },
  {
    id: 'geo_carlos_mendez',
    name: 'Carlos Mendez',
    email: 'c.mendez@wellcontrol.training',
    title: 'District Petroleum Geologist',
    district: 'Northern / Sacramento',
    avatarColor: '#779A3E',
    spatialMode: 'camera-ar',
    currentStepIndex: 1,
    totalSteps: 7,
    status: 'online-ar',
    scorePercent: 92,
    drawdownPassed: false,
    lastActive: 'Active now',
    wellheadPsi: 3000,
    accumulatorPsi: 3000,
    faultInjected: null
  },
  {
    id: 'soge_priya_patel',
    name: 'Priya Patel, PE',
    email: 'p.patel@wellcontrol.training',
    title: 'Senior Oil & Gas Eng (SOGE)',
    district: 'Inland / Coalinga',
    avatarColor: '#ED4E33',
    spatialMode: 'studio',
    currentStepIndex: 6,
    totalSteps: 7,
    status: 'online-studio',
    scorePercent: 100,
    drawdownPassed: true,
    lastActive: 'Active now',
    wellheadPsi: 2950,
    accumulatorPsi: 1660,
    faultInjected: null
  },
  {
    id: 'fe_jordan_taylor',
    name: 'Jordan Taylor',
    email: 'j.taylor@wellcontrol.training',
    title: 'Newly Certified FE',
    district: 'Coastal / Ventura',
    avatarColor: '#BB2031',
    spatialMode: 'camera-ar',
    currentStepIndex: 0,
    totalSteps: 7,
    status: 'online-ar',
    scorePercent: 78,
    drawdownPassed: false,
    lastActive: '2m ago',
    wellheadPsi: 3000,
    accumulatorPsi: 3000,
    faultInjected: 'Hydraulic Manifold Fluid Leak'
  }
];

export const DEFAULT_SESSION: ClassroomSession = {
  sessionId: 'FIELD-KERN-2026',
  title: 'District 4 BOPE Witnessing & Accumulator Certification',
  instructorName: 'Sarah Jenkins, Supervising Oil & Gas Engineer',
  district: 'Inland District (Bakersfield)',
  activeLessonId: 'lesson_bope_clinic_2026',
  participants: DEFAULT_PARTICIPANTS,
  createdAt: '2026-10-27T08:30:00Z',
  broadcastMessage: 'Welcome class. Please ensure camera permissions are enabled for Tabletop AR mode.'
};
