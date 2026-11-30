/**
 * wellEmergencyData.ts — Real-World Well Abandonment Emergency Scenarios,
 * California CalGEM Title 14 CCR / API RP 53 / Cal/OSHA Safety Protocols,
 * Tactile Control Evaluators & Real-Time Physics Step Engine.
 */

import {
  WellEmergencyControls,
  WellEmergencyScenarioId,
  WellEmergencyState
} from '../types/cartt';

export type TactileControlId =
  | 'hoistBrake'
  | 'tiwValve'
  | 'bopRamLever'
  | 'chokeTurns'
  | 'pumpThrottleBpm'
  | 'circManifold'
  | 'esdPressed'
  | 'ventDiverter'
  | 'crewProtocolLogged';

export interface EmergencyDrillStep {
  index: number;
  title: string;
  controlId: TactileControlId;
  targetActionLabel: string;
  safetyRationale: string;
  citation: string;
  isSatisfied: (controls: WellEmergencyControls) => boolean;
}

export interface WellEmergencyScenario {
  id: Exclude<WellEmergencyScenarioId, 'none'>;
  shortTitle: string;
  title: string;
  severity: 'CRITICAL' | 'SEVERE' | 'HIGH';
  operationPhase: string;
  regulatoryBasis: string;
  incidentBrief: string;
  physicalWarningSigns: string[];
  protocolButtonLabel: string;
  protocolSummary: string;
  initialControls: WellEmergencyControls;
  initialTelemetry: {
    casingPsi: number;
    pumpPsi: number;
    pitGainBbls: number;
    h2sPpm: number;
    hookloadKlbs: number;
    hazardLevelPercent: number;
  };
  steps: EmergencyDrillStep[];
  wrongMoveRule: (
    changedControl: TactileControlId,
    controls: WellEmergencyControls
  ) => string | null;
}

export const DEFAULT_EMERGENCY_CONTROLS: WellEmergencyControls = {
  hoistBrake: 'locked',
  tiwValve: 'open',
  bopRamLever: 'open',
  chokeTurns: 0,
  pumpThrottleBpm: 0,
  circManifold: 'forward',
  esdPressed: false,
  ventDiverter: 'atmosphere',
  crewProtocolLogged: false
};

export const INITIAL_EMERGENCY_STATE: WellEmergencyState = {
  activeScenario: 'none',
  drillMode: 'guided',
  status: 'standby',
  currentStepIndex: 0,
  elapsedSeconds: 0,
  mistakes: 0,
  hazardLevelPercent: 0,
  casingPsi: 0,
  pumpPsi: 0,
  pitGainBbls: 0,
  h2sPpm: 0,
  hookloadKlbs: 28,
  lastFeedback: 'Select one of the 5 high-hazard Well Abandonment emergencies to begin hands-on muscle-memory practice.',
  controls: { ...DEFAULT_EMERGENCY_CONTROLS }
};

export const WELL_EMERGENCY_SCENARIOS: WellEmergencyScenario[] = [
  // =========================================================================
  // SCENARIO 1: SUDDEN GAS KICK / BLOWOUT WHILE PULLING TUBING (SWABBING)
  // =========================================================================
  {
    id: 'gas_kick_swab',
    shortTitle: '1. Gas Kick (Swabbing)',
    title: 'Sudden Gas Kick / Blowout While Pulling Tubing',
    severity: 'CRITICAL',
    operationPhase: 'Step 2–4: Pulling 2-3/8" Tubing Above Exposed 5,510\'–6,000\' Perfs',
    regulatoryBasis: '14 CCR § 1722.5 · API RP 53 (Hard Shut-In Protocol)',
    incidentBrief:
      'Pulling tubing too rapidly across the Forbes gas perforations swabbed pressurized natural gas into Terminator 3. Pit volume is climbing fast (+14 bbl) and fluid is surging up the 5-1/2" annulus.',
    physicalWarningSigns: [
      'Return pit gain rising +1.8 bbl/sec with continuous annulus flow',
      'Hookload decreasing slightly as gas buoyancy lifts tubing',
      'Gas bubbles expanding upward toward the surface cellar'
    ],
    protocolButtonLabel: 'Record SIDPP / SICP & Notify CalGEM',
    protocolSummary: 'Shut-in pressures stabilized (SICP 940 psi), well secured for kill-weight fluid bullhead/circulation.',
    initialControls: {
      hoistBrake: 'hoisting',
      tiwValve: 'open',
      bopRamLever: 'open',
      chokeTurns: 0,
      pumpThrottleBpm: 0,
      circManifold: 'forward',
      esdPressed: false,
      ventDiverter: 'atmosphere',
      crewProtocolLogged: false
    },
    initialTelemetry: {
      casingPsi: 240,
      pumpPsi: 0,
      pitGainBbls: 14.2,
      h2sPpm: 0,
      hookloadKlbs: 34,
      hazardLevelPercent: 42
    },
    steps: [
      {
        index: 0,
        title: 'Lock Drawworks Hoist Brake',
        controlId: 'hoistBrake',
        targetActionLabel: 'Pull Hoist Brake Lever → BRAKE LOCKED',
        safetyRationale: 'Immediately stops upward swabbing suction across the 5,510\'–6,000\' gas perforations and sets pipe in slips.',
        citation: 'API RP 53 § 5.2',
        isSatisfied: (c) => c.hoistBrake === 'locked'
      },
      {
        index: 1,
        title: 'Stab & Close TIW Safety Valve (FOSV)',
        controlId: 'tiwValve',
        targetActionLabel: 'Twist TIW Handwheel → CLOSED',
        safetyRationale: 'Seals the open 2-3/8" tubing bore so pressurized gas cannot blow straight up through the rig floor.',
        citation: '14 CCR § 1722.5(a)',
        isSatisfied: (c) => c.tiwValve === 'closed'
      },
      {
        index: 2,
        title: 'Throw Koomey BOP Ram Lever to CLOSE',
        controlId: 'bopRamLever',
        targetActionLabel: 'Throw Koomey BOP Lever → CLOSE',
        safetyRationale: 'Actuates the 3,000 psi annular/pipe ram stack to seal the 5-1/2" casing annulus around the tubing.',
        citation: '14 CCR § 1722.5(c)',
        isSatisfied: (c) => c.bopRamLever === 'closed'
      },
      {
        index: 3,
        title: 'Close Choke Handwheel & Record Shut-In PSI',
        controlId: 'chokeTurns',
        targetActionLabel: 'Twist Choke Handwheel → 100% CLOSED, then Log SIDPP/SICP',
        safetyRationale: 'Completes hard shut-in so pit gain halts immediately and shut-in casing/tubing pressures can be safely measured.',
        citation: '14 CCR § 1722.5 · API RP 53',
        isSatisfied: (c) => c.chokeTurns >= 90 && c.crewProtocolLogged
      }
    ],
    wrongMoveRule: (changed, c) => {
      if (changed === 'hoistBrake' && c.hoistBrake === 'pull_free') {
        return 'DANGER: Pulling pipe faster during an active kick intensifies swabbing and accelerates gas influx!';
      }
      if (changed === 'chokeTurns' && c.chokeTurns < 40 && c.bopRamLever === 'closed') {
        return 'DANGER: Opening the choke while gas is migrating releases live gas to surface — twist Choke to 100% CLOSED!';
      }
      if (changed === 'pumpThrottleBpm' && c.pumpThrottleBpm > 0) {
        return 'CAUTION: Do not start pumping before the well is shut in and SIDPP/SICP pressures are confirmed!';
      }
      return null;
    }
  },

  // =========================================================================
  // SCENARIO 2: H2S / SOUR GAS RELEASE AT WELLHEAD & CELLAR
  // =========================================================================
  {
    id: 'h2s_sour_release',
    shortTitle: '2. H₂S Sour Gas Release',
    title: 'Toxic H₂S Sour Gas Release at Wellhead & Cellar',
    severity: 'CRITICAL',
    operationPhase: 'Step 1 / 12: Wellhead Tie-In, Circulation & Cellar Inspection',
    regulatoryBasis: '14 CCR § 1722(h) · Cal/OSHA 8 CCR § 5155 (10 ppm PEL / 100 ppm IDLH)',
    incidentBrief:
      'While breaking circulation at the Terminator 3 wellhead, a pocket of sour gas vents from the cellar. Rig-floor H₂S sensors just spiked past 24 ppm and are climbing rapidly toward lethal IDLH levels.',
    physicalWarningSigns: [
      'H₂S alarm screeching above 20 ppm — rotten-egg odor rapidly deadens sense of smell',
      'Heavier-than-air sour gas pooling inside the concrete cellar',
      'Downwind rig crew exposed unless well is remotely isolated & vented to flare'
    ],
    protocolButtonLabel: 'Confirm SCBA + Upwind Muster & CalGEM Call',
    protocolSummary: 'All crew accounted for at upwind muster with SCBA; CalGEM District emergency report logged.',
    initialControls: {
      hoistBrake: 'locked',
      tiwValve: 'closed',
      bopRamLever: 'open',
      chokeTurns: 0,
      pumpThrottleBpm: 2.0,
      circManifold: 'forward',
      esdPressed: false,
      ventDiverter: 'atmosphere',
      crewProtocolLogged: false
    },
    initialTelemetry: {
      casingPsi: 420,
      pumpPsi: 650,
      pitGainBbls: 3.1,
      h2sPpm: 28,
      hookloadKlbs: 28,
      hazardLevelPercent: 48
    },
    steps: [
      {
        index: 0,
        title: 'Strike Guarded Red ESD Shutdown Button',
        controlId: 'esdPressed',
        targetActionLabel: 'Press Red ESD Emergency Shutdown',
        safetyRationale: 'Cuts rig pump power and slams surface hydraulic master/wing valves shut remotely without entering the cellar.',
        citation: '14 CCR § 1724.3 · API RP 14C',
        isSatisfied: (c) => c.esdPressed
      },
      {
        index: 1,
        title: 'Throw Koomey BOP Ram Lever to CLOSE',
        controlId: 'bopRamLever',
        targetActionLabel: 'Throw Koomey BOP Lever → CLOSE',
        safetyRationale: 'Establishes a positive 3,000 psi mechanical seal below the wellhead flange to stop sour gas rising from downhole.',
        citation: '14 CCR § 1722.5',
        isSatisfied: (c) => c.bopRamLever === 'closed'
      },
      {
        index: 2,
        title: 'Switch Vent Diverter Wheel to FLARE / CONTAIN',
        controlId: 'ventDiverter',
        targetActionLabel: 'Turn Vent Diverter → FLARE / CONTAIN',
        safetyRationale: 'Routes trapped sour gas away from the rig floor and cellar to the flare/scrubber instead of venting to atmosphere.',
        citation: 'Cal/OSHA 8 CCR § 5155',
        isSatisfied: (c) => c.ventDiverter === 'flare_contain'
      },
      {
        index: 3,
        title: 'Execute Upwind SCBA Muster & CalGEM Emergency Call',
        controlId: 'crewProtocolLogged',
        targetActionLabel: 'Click Confirm SCBA + Upwind Muster & CalGEM Call',
        safetyRationale: 'Moves personnel crosswind/upwind out of low-lying H₂S pockets and initiates mandatory CalGEM emergency notice.',
        citation: '14 CCR § 1722(h)',
        isSatisfied: (c) => c.crewProtocolLogged
      }
    ],
    wrongMoveRule: (changed, c) => {
      if (changed === 'ventDiverter' && c.ventDiverter === 'atmosphere') {
        return 'DANGER: Venting H₂S to atmosphere floods the cellar and rig floor with lethal gas — switch to FLARE / CONTAIN!';
      }
      if (changed === 'bopRamLever' && c.bopRamLever === 'open') {
        return 'DANGER: Opening the BOP rams releases fresh sour gas up the casing!';
      }
      return null;
    }
  },

  // =========================================================================
  // SCENARIO 3: FORMATION FRACTURE & LOST CIRCULATION DURING BOFW SQUEEZE
  // =========================================================================
  {
    id: 'bofw_frac_lost_circ',
    shortTitle: '3. BOFW Frac (>1,850 psi)',
    title: 'Formation Fracture & Lost Circulation at 1,715\' BOFW Squeeze',
    severity: 'SEVERE',
    operationPhase: 'Step 9: Squeezing 40 CF Cement Across 1,665\' Base of Fresh Water',
    regulatoryBasis: '14 CCR § 1723.1 (Freshwater Protection · Max Squeeze 1,850 psi)',
    incidentBrief:
      'While squeezing cement out the 1,715\' perforations across Terminator 3\'s Base of Fresh Water (1,665\'), the cementer over-throttled the pump to 4.5 BPM. Pressure hit 2,180 psi and the sandstone just fractured laterally!',
    physicalWarningSigns: [
      'Squeeze pressure exceeded 1,850 psi frac gradient, then dropped sharply as rock parted',
      'Annulus returns fell to 0% — slurry escaping into formation fissures',
      'Risk of contaminating California freshwater aquifer if pumping continues'
    ],
    protocolButtonLabel: 'Log Hesitation Squeeze Hold & Notify CalGEM FE',
    protocolSummary: 'Pumping halted, squeeze pressure bled below 1,400 psi, hesitation gel-strength hold logged with CalGEM.',
    initialControls: {
      hoistBrake: 'locked',
      tiwValve: 'open',
      bopRamLever: 'closed',
      chokeTurns: 100,
      pumpThrottleBpm: 4.5,
      circManifold: 'forward',
      esdPressed: false,
      ventDiverter: 'flare_contain',
      crewProtocolLogged: false
    },
    initialTelemetry: {
      casingPsi: 1480,
      pumpPsi: 2180,
      pitGainBbls: -6.5,
      h2sPpm: 0,
      hookloadKlbs: 24,
      hazardLevelPercent: 46
    },
    steps: [
      {
        index: 0,
        title: 'Dial Pump Throttle Knob DOWN to 0.0 BPM',
        controlId: 'pumpThrottleBpm',
        targetActionLabel: 'Twist Pump Throttle Knob → 0.0 BPM',
        safetyRationale: 'Immediately halts injection pressure so the lateral fracture stops propagating into freshwater zones.',
        citation: '14 CCR § 1723.1',
        isSatisfied: (c) => c.pumpThrottleBpm <= 0.2
      },
      {
        index: 1,
        title: 'Crack Choke Handwheel to CONTROLLED BLEED (50%)',
        controlId: 'chokeTurns',
        targetActionLabel: 'Turn Choke Handwheel → 50% BLEED (< 1,500 psi)',
        safetyRationale: 'Relieves trapped squeeze pressure safely below the 1,850 psi fracture closure pressure without swabbing the plug.',
        citation: 'Terminator 3 Permit · Step 9',
        isSatisfied: (c) => c.chokeTurns >= 30 && c.chokeTurns <= 70
      },
      {
        index: 2,
        title: 'Switch Manifold Lever to HESITATION / SHUT-IN',
        controlId: 'circManifold',
        targetActionLabel: 'Throw Manifold Lever → HESITATION HOLD',
        safetyRationale: 'Isolates the squeeze manifold so cement filter-cake can bridge the fracture and build static gel strength.',
        citation: 'API RP 65-2',
        isSatisfied: (c) => c.circManifold === 'hesitation'
      },
      {
        index: 3,
        title: 'Log Hesitation Squeeze Hold & Notify CalGEM FE',
        controlId: 'crewProtocolLogged',
        targetActionLabel: 'Click Log Hesitation Squeeze Hold & Notify CalGEM FE',
        safetyRationale: 'CalGEM requires immediate notification and a witnessed low-pressure hesitation re-squeeze + tag ≤ 1,615\'.',
        citation: '14 CCR § 1723.1(b)',
        isSatisfied: (c) => c.crewProtocolLogged
      }
    ],
    wrongMoveRule: (changed, c) => {
      if (changed === 'pumpThrottleBpm' && c.pumpThrottleBpm >= 3.0) {
        return 'DANGER: Pumping faster widens the sandstone fracture and drives cement away from the 1,665\' BOFW seal — dial pump to 0.0 BPM!';
      }
      if (changed === 'circManifold' && c.circManifold === 'reverse' && c.pumpThrottleBpm > 0) {
        return 'CAUTION: Reverse-circulating while pressure is still above frac gradient can wash away the BOFW plug completely!';
      }
      return null;
    }
  },

  // =========================================================================
  // SCENARIO 4: CEMENT OVER-FILL, FLASH-SET RISK & STUCK TUBING STRING
  // =========================================================================
  {
    id: 'cement_overfill_stuck',
    shortTitle: '4. Overfill & Stuck Pipe',
    title: 'Cement Over-Fill, Flash-Set Risk & Stuck 2-3/8" Tubing',
    severity: 'SEVERE',
    operationPhase: 'Step 4–5: Pumping Bottom Hydrocarbon Plug (Over-Pumped > 220 CF)',
    regulatoryBasis: '14 CCR § 1723 · 14 CCR § 1775 (Spill Prevention & Well Control)',
    incidentBrief:
      'A miscalculation in sacks over-pumped 250+ CF of neat Class G slurry inside Terminator 3. Cement rose 400 ft above the 2-3/8" tubing shoe, hookload drag just spiked to 56 klbs, and displaced water is spilling out the cellar!',
    physicalWarningSigns: [
      'Pump pressure climbing fast (+1,550 psi) as slurry thickens around tubing',
      'Hookload drag rising sharply — tubing will cement in permanently in minutes',
      'Displaced brine/water overflowing the surface cellar (+11 bbl spill)'
    ],
    protocolButtonLabel: 'Contain Cellar Spill & Verify Free Tubing',
    protocolSummary: 'Tubing reversed clean and pulled above TOC before flash-set; cellar vacuum truck containment logged.',
    initialControls: {
      hoistBrake: 'locked',
      tiwValve: 'open',
      bopRamLever: 'open',
      chokeTurns: 0,
      pumpThrottleBpm: 3.5,
      circManifold: 'forward',
      esdPressed: false,
      ventDiverter: 'atmosphere',
      crewProtocolLogged: false
    },
    initialTelemetry: {
      casingPsi: 310,
      pumpPsi: 1580,
      pitGainBbls: 11.4,
      h2sPpm: 0,
      hookloadKlbs: 56,
      hazardLevelPercent: 44
    },
    steps: [
      {
        index: 0,
        title: 'Dial Cement Pump Throttle to 0.0 BPM',
        controlId: 'pumpThrottleBpm',
        targetActionLabel: 'Twist Pump Throttle Knob → 0.0 BPM',
        safetyRationale: 'Stops adding excess cement slurry and halts surface cellar water overflow immediately.',
        citation: '14 CCR § 1775',
        isSatisfied: (c) => c.pumpThrottleBpm <= 0.2
      },
      {
        index: 1,
        title: 'Throw Circulation Manifold to REVERSE CIRCULATE',
        controlId: 'circManifold',
        targetActionLabel: 'Throw Manifold Lever → REVERSE CIRCULATE',
        safetyRationale: 'Flushes clean freshwater down the 5-1/2" annulus and up the 2-3/8" tubing to wash excess slurry off the stinger before flash-set.',
        citation: 'API RP 65-2 · Balanced Plug Recovery',
        isSatisfied: (c) => c.circManifold === 'reverse'
      },
      {
        index: 2,
        title: 'Pull Drawworks Lever to PULL FREE (Strip Above TOC)',
        controlId: 'hoistBrake',
        targetActionLabel: 'Pull Hoist Lever → PULL FREE (Above TOC)',
        safetyRationale: 'Pulls the tubing shoe cleanly above the cement top while slurry is still pumpable, preventing a permanent stuck-pipe fish.',
        citation: 'Terminator 3 Program · Step 5',
        isSatisfied: (c) => c.hoistBrake === 'pull_free'
      },
      {
        index: 3,
        title: 'Contain Cellar Overflow & Verify Free Tubing',
        controlId: 'crewProtocolLogged',
        targetActionLabel: 'Click Contain Cellar Spill & Verify Free Tubing',
        safetyRationale: 'Secures surface cellar spill containment per CalGEM environmental rules and resets for verified WOC + 3,000 lb tag.',
        citation: '14 CCR § 1775(a)',
        isSatisfied: (c) => c.crewProtocolLogged
      }
    ],
    wrongMoveRule: (changed, c) => {
      if (changed === 'pumpThrottleBpm' && c.pumpThrottleBpm > 2.5 && c.circManifold === 'forward') {
        return 'DANGER: Continuing forward pumping buries the tubing deeper in cement and floods the surface cellar!';
      }
      if (changed === 'bopRamLever' && c.bopRamLever === 'closed' && c.hoistBrake !== 'pull_free') {
        return 'CAUTION: Closing pipe rams locks the tubing in place inside wet cement — reverse-circulate and pull free first!';
      }
      return null;
    }
  },

  // =========================================================================
  // SCENARIO 5: TRAPPED PRESSURE / SUSTAINED CASING PRESSURE (SCP)
  // =========================================================================
  {
    id: 'trapped_pressure_scp',
    shortTitle: '5. Trapped SCP Pressure',
    title: 'Sustained Casing Pressure (SCP) & Blown Seal Before Casing Cut',
    severity: 'HIGH',
    operationPhase: 'Step 12–14: Pre-Cutoff Verification Before Nippling Down BOPE',
    regulatoryBasis: '14 CCR § 1723 · 14 CCR § 1724.1 (Zero Trapped Pressure Before Cutoff)',
    incidentBrief:
      'The rig crew is ready to unbolt the BOPE and cut casing 6 ft below grade, but the 5-1/2" × 9-5/8" backside gauge just climbed to 720 psi! Unbolting a pressurized flange or cutting casing under SCP can cause a lethal flange blowout.',
    physicalWarningSigns: [
      'Casing/annulus pressure climbing steadily to 720 psi after WOC',
      'Micro-annulus gas migrating past a channeled plug behind casing',
      'Crew attempting to loosen BOPE flange bolts under live pressure'
    ],
    protocolButtonLabel: 'Issue CalGEM Stop-Work & Remedial Squeeze Order',
    protocolSummary: 'BOPE kept closed, controlled bleed confirmed true SCP rebuild; cutoff halted and remedial squeeze ordered.',
    initialControls: {
      hoistBrake: 'locked',
      tiwValve: 'closed',
      bopRamLever: 'open',
      chokeTurns: 100,
      pumpThrottleBpm: 0,
      circManifold: 'hesitation',
      esdPressed: false,
      ventDiverter: 'atmosphere',
      crewProtocolLogged: false
    },
    initialTelemetry: {
      casingPsi: 720,
      pumpPsi: 0,
      pitGainBbls: 0,
      h2sPpm: 0,
      hookloadKlbs: 0,
      hazardLevelPercent: 38
    },
    steps: [
      {
        index: 0,
        title: 'Close & Lock Koomey BOP Rams (DO NOT Unbolt Flange)',
        controlId: 'bopRamLever',
        targetActionLabel: 'Throw Koomey BOP Lever → CLOSE',
        safetyRationale: 'Keeps full pressure containment across the wellhead before attempting any bleed-off or diagnostics.',
        citation: '14 CCR § 1722.5',
        isSatisfied: (c) => c.bopRamLever === 'closed'
      },
      {
        index: 1,
        title: 'Route Vent Diverter to FLARE / GAUGE TANK',
        controlId: 'ventDiverter',
        targetActionLabel: 'Turn Vent Diverter → FLARE / CONTAIN',
        safetyRationale: 'Ensures trapped casing gas bleeds safely into a closed gauge tank/flare rather than igniting on the rig floor.',
        citation: 'API RP 90-2 (Annular Casing Pressure)',
        isSatisfied: (c) => c.ventDiverter === 'flare_contain'
      },
      {
        index: 2,
        title: 'Crack Needle Choke Wheel to CONTROLLED BLEED (50%)',
        controlId: 'chokeTurns',
        targetActionLabel: 'Twist Choke Handwheel → 50% CONTROLLED BLEED',
        safetyRationale: 'Slowly bleeds pressure to test whether it drops to 0 psi (thermal) or rebuilds continuously (true SCP gas migration).',
        citation: '14 CCR § 1724.1',
        isSatisfied: (c) => c.chokeTurns >= 30 && c.chokeTurns <= 70
      },
      {
        index: 3,
        title: 'Issue CalGEM Stop-Work & Remedial Squeeze Order',
        controlId: 'crewProtocolLogged',
        targetActionLabel: 'Click Issue CalGEM Stop-Work & Remedial Squeeze Order',
        safetyRationale: 'Pressure rebuilt after bleed — confirms active gas migration! Casing cutoff is prohibited until remediated and re-witnessed.',
        citation: '14 CCR § 1723(f)',
        isSatisfied: (c) => c.crewProtocolLogged
      }
    ],
    wrongMoveRule: (changed, c) => {
      if (changed === 'chokeTurns' && c.chokeTurns < 20) {
        return 'DANGER: Slamming the choke wide open under 720 psi causes violent gas blowdown and seal damage — hold 50% Controlled Bleed!';
      }
      if (changed === 'bopRamLever' && c.bopRamLever === 'open') {
        return 'DANGER: Never open the BOP or loosen wellhead bolts while 720 psi is trapped on the casing!';
      }
      return null;
    }
  }
];

export function getEmergencyScenario(id: WellEmergencyScenarioId): WellEmergencyScenario | null {
  if (id === 'none') return null;
  return WELL_EMERGENCY_SCENARIOS.find((s) => s.id === id) || null;
}

export function createScenarioStartState(
  scenarioId: Exclude<WellEmergencyScenarioId, 'none'>,
  drillMode: 'guided' | 'stress_test'
): WellEmergencyState {
  const sc = WELL_EMERGENCY_SCENARIOS.find((s) => s.id === scenarioId) || WELL_EMERGENCY_SCENARIOS[0];
  return {
    activeScenario: sc.id,
    drillMode,
    status: 'active',
    currentStepIndex: 0,
    elapsedSeconds: 0,
    mistakes: 0,
    hazardLevelPercent: sc.initialTelemetry.hazardLevelPercent,
    casingPsi: sc.initialTelemetry.casingPsi,
    pumpPsi: sc.initialTelemetry.pumpPsi,
    pitGainBbls: sc.initialTelemetry.pitGainBbls,
    h2sPpm: sc.initialTelemetry.h2sPpm,
    hookloadKlbs: sc.initialTelemetry.hookloadKlbs,
    lastFeedback:
      drillMode === 'guided'
        ? `ALARM ACTIVE: ${sc.title}. Step 1: ${sc.steps[0].targetActionLabel}`
        : `STRESS DRILL LIVE (NO HINTS): ${sc.title} — React using the physical rig controls!`,
    controls: { ...sc.initialControls }
  };
}

/**
 * Advance real-time telemetry and hazard physics by 1 second during an active emergency drill.
 * Responds dynamically to each physical control the trainee has already turned/pulled!
 */
export function tickEmergencyPhysics(state: WellEmergencyState): WellEmergencyState {
  if (state.status !== 'active' || state.activeScenario === 'none') return state;
  const sc = getEmergencyScenario(state.activeScenario);
  if (!sc) return state;

  const c = state.controls;
  let { casingPsi, pumpPsi, pitGainBbls, h2sPpm, hookloadKlbs, hazardLevelPercent } = state;

  if (sc.id === 'gas_kick_swab') {
    const swabbingActive = c.hoistBrake !== 'locked';
    const annulusOpen = c.bopRamLever !== 'closed';
    const tubingOpen = c.tiwValve !== 'closed';
    const chokeOpen = c.chokeTurns < 90;

    if (swabbingActive || annulusOpen || tubingOpen || chokeOpen) {
      const rate = (swabbingActive ? 1.8 : 0.4) + (annulusOpen ? 1.1 : 0) + (tubingOpen ? 0.9 : 0) + (chokeOpen ? 0.6 : 0);
      pitGainBbls = Number((pitGainBbls + rate * 0.45).toFixed(1));
      casingPsi = Math.min(1850, Math.round(casingPsi + (annulusOpen ? 18 : 26)));
      hazardLevelPercent = Math.min(100, Number((hazardLevelPercent + rate * 0.9).toFixed(1)));
    } else {
      // Shut-in achieved! Pressures stabilize cleanly
      casingPsi = Math.min(940, Math.round(casingPsi + 10));
      hazardLevelPercent = Math.max(12, Number((hazardLevelPercent - 4).toFixed(1)));
    }
  } else if (sc.id === 'h2s_sour_release') {
    const isolated = c.esdPressed && c.bopRamLever === 'closed';
    const flaring = c.ventDiverter === 'flare_contain';
    if (!isolated || !flaring) {
      const delta = (!c.esdPressed ? 3.5 : 0.8) + (c.bopRamLever !== 'closed' ? 2.5 : 0) + (!flaring ? 1.8 : 0);
      h2sPpm = Math.min(140, Math.round(h2sPpm + delta));
      casingPsi = c.esdPressed ? Math.max(180, casingPsi - 12) : Math.min(820, casingPsi + 10);
      hazardLevelPercent = Math.min(100, Number((hazardLevelPercent + delta * 0.45).toFixed(1)));
    } else {
      h2sPpm = Math.max(2, Math.round(h2sPpm - 5));
      hazardLevelPercent = Math.max(10, Number((hazardLevelPercent - 5).toFixed(1)));
    }
  } else if (sc.id === 'bofw_frac_lost_circ') {
    const pumping = c.pumpThrottleBpm > 0.2;
    const pressureBled = c.chokeTurns >= 30 && c.chokeTurns <= 70;
    if (pumping) {
      pumpPsi = Math.min(2450, Math.round(pumpPsi + c.pumpThrottleBpm * 14));
      pitGainBbls = Number((pitGainBbls - c.pumpThrottleBpm * 0.4).toFixed(1));
      hazardLevelPercent = Math.min(100, Number((hazardLevelPercent + 2.8).toFixed(1)));
    } else {
      pumpPsi = pressureBled ? Math.max(1280, pumpPsi - 95) : Math.max(1760, pumpPsi - 25);
      casingPsi = pressureBled ? Math.max(1150, casingPsi - 45) : casingPsi;
      if (pressureBled && c.circManifold === 'hesitation') {
        hazardLevelPercent = Math.max(12, Number((hazardLevelPercent - 5).toFixed(1)));
      } else {
        hazardLevelPercent = Math.min(100, Number((hazardLevelPercent + 0.9).toFixed(1)));
      }
    }
  } else if (sc.id === 'cement_overfill_stuck') {
    const stillPumping = c.pumpThrottleBpm > 0.2;
    const reversing = c.circManifold === 'reverse';
    const pullingFree = c.hoistBrake === 'pull_free';
    if (stillPumping) {
      pumpPsi = Math.min(2200, Math.round(pumpPsi + 32));
      pitGainBbls = Number((pitGainBbls + 0.9).toFixed(1));
      hookloadKlbs = Math.min(88, Math.round(hookloadKlbs + 2));
      hazardLevelPercent = Math.min(100, Number((hazardLevelPercent + 3.0).toFixed(1)));
    } else if (reversing && pullingFree) {
      pumpPsi = Math.max(420, pumpPsi - 85);
      hookloadKlbs = Math.max(29, hookloadKlbs - 4);
      hazardLevelPercent = Math.max(14, Number((hazardLevelPercent - 5).toFixed(1)));
    } else {
      hookloadKlbs = Math.min(85, Math.round(hookloadKlbs + 1));
      hazardLevelPercent = Math.min(100, Number((hazardLevelPercent + 1.4).toFixed(1)));
    }
  } else if (sc.id === 'trapped_pressure_scp') {
    const bopClosed = c.bopRamLever === 'closed';
    const bleeding = c.chokeTurns >= 30 && c.chokeTurns <= 70;
    if (!bopClosed) {
      casingPsi = Math.min(1150, casingPsi + 16);
      hazardLevelPercent = Math.min(100, Number((hazardLevelPercent + 2.4).toFixed(1)));
    } else if (bleeding && c.ventDiverter === 'flare_contain') {
      // Bleeds down, then demonstrates subtle SCP rebound around 260-320 psi
      casingPsi = casingPsi > 310 ? Math.max(280, casingPsi - 65) : Math.min(340, casingPsi + 8);
      hazardLevelPercent = Math.max(16, Number((hazardLevelPercent - 4).toFixed(1)));
    } else {
      casingPsi = Math.min(980, casingPsi + 8);
      hazardLevelPercent = Math.min(100, Number((hazardLevelPercent + 1.0).toFixed(1)));
    }
  }

  const escalated = hazardLevelPercent >= 100;
  return {
    ...state,
    elapsedSeconds: state.elapsedSeconds + 1,
    casingPsi,
    pumpPsi,
    pitGainBbls,
    h2sPpm,
    hookloadKlbs,
    hazardLevelPercent,
    status: escalated ? 'escalated' : state.status,
    lastFeedback: escalated
      ? `INCIDENT ESCALATED: Hazard hit 100% before containment completed. Reset drill and execute the 4-step sequence rapidly!`
      : state.lastFeedback
  };
}

/**
 * Evaluate a tactile control change against the active emergency scenario's sequence.
 */
export function applyEmergencyControlAction(
  state: WellEmergencyState,
  changedControl: TactileControlId,
  patch: Partial<WellEmergencyControls>
): { nextState: WellEmergencyState; sound: 'ratchet' | 'ram' | 'hiss' | 'warning' | 'success' | 'click' } {
  const nextControls: WellEmergencyControls = {
    ...state.controls,
    ...patch
  };

  // ESD button automatically cuts pump throttle to 0 BPM in real life
  if (changedControl === 'esdPressed' && patch.esdPressed) {
    nextControls.pumpThrottleBpm = 0;
  }

  const sc = getEmergencyScenario(state.activeScenario);
  if (!sc || state.status !== 'active') {
    return {
      nextState: { ...state, controls: nextControls },
      sound: changedControl === 'bopRamLever' || changedControl === 'hoistBrake' ? 'ram' : 'ratchet'
    };
  }

  // Check for dangerous wrong-move action first
  const wrongMsg = sc.wrongMoveRule(changedControl, nextControls);
  if (wrongMsg) {
    return {
      nextState: {
        ...state,
        controls: nextControls,
        mistakes: state.mistakes + 1,
        hazardLevelPercent: Math.min(100, Number((state.hazardLevelPercent + 10).toFixed(1))),
        lastFeedback: wrongMsg
      },
      sound: 'warning'
    };
  }

  // Advance step progress sequentially
  let nextStep = state.currentStepIndex;
  while (nextStep < sc.steps.length && sc.steps[nextStep].isSatisfied(nextControls)) {
    nextStep += 1;
  }

  const allComplete = nextStep >= sc.steps.length;
  const progressed = nextStep > state.currentStepIndex;

  let feedback = state.lastFeedback;
  if (allComplete) {
    feedback = `WELL SECURED in ${state.elapsedSeconds}s (${state.mistakes} ${state.mistakes === 1 ? 'error' : 'errors'}) — ${sc.protocolSummary}`;
  } else if (progressed) {
    const completedStep = sc.steps[nextStep - 1];
    const upcomingStep = sc.steps[nextStep];
    feedback =
      state.drillMode === 'guided'
        ? `✓ ${completedStep.title} COMPLETE! Next (${nextStep + 1}/4): ${upcomingStep.targetActionLabel}`
        : `✓ Action ${nextStep}/4 verified — continue securing the well!`;
  } else {
    // Check if the trainee skipped ahead or touched a control not yet needed
    const expected = sc.steps[state.currentStepIndex];
    if (changedControl !== expected.controlId && changedControl !== 'crewProtocolLogged') {
      feedback =
        state.drillMode === 'guided'
          ? `Sequence Note: Complete Step ${state.currentStepIndex + 1} first — ${expected.targetActionLabel}.`
          : `Control adjusted (${changedControl}). Check gauges and verify sequence order.`;
    } else if (changedControl === 'crewProtocolLogged' && state.currentStepIndex < sc.steps.length - 1) {
      return {
        nextState: {
          ...state,
          controls: { ...nextControls, crewProtocolLogged: false },
          mistakes: state.mistakes + 1,
          lastFeedback: `HOLD: Complete the physical mechanical controls first (Step ${state.currentStepIndex + 1}) before signing off the emergency protocol!`
        },
        sound: 'warning'
      };
    }
  }

  const nextHazard = allComplete
    ? 8
    : progressed
      ? Math.max(12, Number((state.hazardLevelPercent - 12).toFixed(1)))
      : state.hazardLevelPercent;

  const sound: 'ratchet' | 'ram' | 'hiss' | 'warning' | 'success' | 'click' = allComplete
    ? 'success'
    : changedControl === 'bopRamLever' || changedControl === 'hoistBrake' || changedControl === 'esdPressed'
      ? 'ram'
      : changedControl === 'chokeTurns' && nextControls.chokeTurns > 15 && nextControls.chokeTurns < 85
        ? 'hiss'
        : changedControl === 'tiwValve' || changedControl === 'chokeTurns' || changedControl === 'pumpThrottleBpm'
          ? 'ratchet'
          : 'click';

  return {
    nextState: {
      ...state,
      controls: nextControls,
      currentStepIndex: nextStep,
      status: allComplete ? 'secured' : 'active',
      hazardLevelPercent: nextHazard,
      lastFeedback: feedback
    },
    sound
  };
}
