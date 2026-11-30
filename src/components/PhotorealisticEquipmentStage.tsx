/**
 * PhotorealisticEquipmentStage.tsx — Authentic Photorealistic Interactive Visual Twin Stage
 * Covers ALL non-wellbore CalGEM modules (BOPE Stack, Nipple-Up, Koomey Skid,
 * Production Wellhead ESD, Environmental FLIR OGI, and Class II UIC SAPT) with:
 * - Authentic documentary field photographs of real oilfield equipment
 * - Direct clickable hotspots positioned on the real valves, rams, hatches & levers
 * - Real-time pressure, hydraulic & thermal reactions on every click
 * - One-click CalGEM Field Inspection (FI) Photo capture straight into WellSTAR
 * - Full User Zoom (50%–240%), Directional Pan/Scroll (← → ↑ ↓), and Minimize All UI
 */

import React, { useState, useRef } from 'react';
import { useLesson } from '../context/LessonContext';
import { WELL_ABD_IMAGES } from '../data/wellAbandonmentData';
import { audioSynth } from '../utils/audioSynth';
import {
  ZoomIn,
  ZoomOut,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  ChevronDown,
  Maximize2,
  Minimize2,
  Zap,
  CheckCircle2,
  AlertTriangle,
  Flame,
  Gauge,
  Shield,
  Camera,
  FileText,
  Crosshair,
  Power,
  Wrench,
  Lock,
  Unlock,
  Video
} from 'lucide-react';

interface Props {
  uiMinimized: boolean;
  onToggleUiMinimized: () => void;
  onSwitchTo3DAR: () => void;
  onEnterLivePhoneAR?: () => void;
}

interface InteractiveHotspot {
  id: string;
  label: string;
  stateText: string;
  actionHint: string;
  leftPct: number;
  topPct: number;
  status: 'ok' | 'warn' | 'alert';
  onClick: () => void;
}

export const PhotorealisticEquipmentStage: React.FC<Props> = ({
  uiMinimized,
  onToggleUiMinimized,
  onSwitchTo3DAR,
  onEnterLivePhoneAR
}) => {
  const {
    isTraineeLocked,
    activeVisualApp,
    activeLesson,
    bopeState,
    toggleRam,
    nippleUpState,
    setHoistElevation,
    snapToCenterAlignment,
    selectNippleUpGasket,
    torqueAllStudsStarPattern,
    toggleNippleUpTestPlug,
    startNippleUpPressureTest,
    koomeyState,
    toggleTriplexPump,
    advanceDrawdownStep,
    resetDrawdownTest,
    wellheadState,
    triggerESD,
    toggleWellheadValve,
    environmentalState,
    toggleThiefHatch,
    toggleThermalOgi,
    uicState,
    toggleChartRecorder,
    setAnnulusPressure,
    captureFieldPhoto,
    setQaqcModalOpen
  } = useLesson();

  const scrollRef = useRef<HTMLDivElement>(null);
  const [zoomPct, setZoomPct] = useState<number>(100);
  const [actionFeedback, setActionFeedback] = useState<string>('');
  const [photoSavedBanner, setPhotoSavedBanner] = useState<boolean>(false);

  const flashFeedback = (msg: string) => {
    setActionFeedback(msg);
  };

  const scrollByDelta = (dx: number, dy: number) => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: dx, top: dy, behavior: 'smooth' });
    }
  };

  const resetView = () => {
    audioSynth.playSwitchClick();
    setZoomPct(100);
    if (scrollRef.current) {
      scrollRef.current.scrollTo({ left: 0, top: 0, behavior: 'smooth' });
    }
  };

  // Resolve authentic real-life field photograph, interactive clickable hotspots & live telemetry
  let heroImage = WELL_ABD_IMAGES.realBopeStack;
  let title = 'Class II 3M–5M BOPE Stack — Live Interactive Field Twin';
  let subtitle = '14 CCR § 1722.5 · API RP 53 · Click Any Preventer or Valve Directly';
  let badges: { label: string; value: string; status: 'ok' | 'warn' | 'alert' }[] = [];
  let hotspots: InteractiveHotspot[] = [];

  if (activeVisualApp === 'bope') {
    heroImage = WELL_ABD_IMAGES.realBopeStack;
    title = 'Blowout Prevention Equipment (BOPE) Stack — Interactive Field Photo Twin';
    subtitle = '14 CCR § 1722.5 · Click Annular, Pipe Ram, Blind/Shear Ram, VBR, HCR or Kill Valve Directly';

    const anySealed =
      !bopeState.annularOpen ||
      !bopeState.upperPipeRamOpen ||
      !bopeState.lowerBlindRamOpen ||
      !bopeState.lowermostVbrOpen;

    badges = [
      {
        label: 'WELLHEAD / CASING PSI',
        value: `${bopeState.wellheadPsi} / ${bopeState.casingPsi} psi`,
        status: bopeState.wellheadPsi > 2500 ? 'alert' : anySealed ? 'ok' : 'warn'
      },
      {
        label: 'ANNULAR & PIPE RAM',
        value: `${bopeState.annularOpen ? 'ANN OPEN' : 'ANN SEALED'} · ${bopeState.upperPipeRamOpen ? 'UPR OPEN' : 'UPR SEALED'}`,
        status: !bopeState.annularOpen || !bopeState.upperPipeRamOpen ? 'ok' : 'warn'
      },
      {
        label: 'BLIND RAM & HCR CHOKE',
        value: `${bopeState.lowerBlindRamOpen ? 'BLD OPEN' : 'BLD SHUT'} · ${bopeState.hcrChokeValveOpen ? 'HCR OPEN' : 'HCR CLOSED'}`,
        status: !bopeState.lowerBlindRamOpen ? 'alert' : bopeState.hcrChokeValveOpen ? 'warn' : 'ok'
      },
      {
        label: 'KOOMEY ACCUMULATOR',
        value: `${koomeyState.accumulatorPsi} psi · Flow ${bopeState.mudFlowGpm} gpm`,
        status: koomeyState.accumulatorPsi >= 1200 ? 'ok' : 'alert'
      }
    ];

    hotspots = [
      {
        id: 'bop_annular',
        label: 'Annular Preventer (Bag)',
        stateText: bopeState.annularOpen ? 'OPEN' : 'SEALED SHUT',
        actionHint: bopeState.annularOpen ? 'Click to Close Annular' : 'Click to Open Annular',
        leftPct: 50,
        topPct: 22,
        status: bopeState.annularOpen ? 'warn' : 'ok',
        onClick: () => {
          const closing = bopeState.annularOpen;
          toggleRam('annular');
          flashFeedback(
            closing
              ? 'Annular Elastomer Bag SEALED — wellbore flow halted, Koomey accumulator drew down.'
              : 'Annular Preventer OPENED — drill pipe annulus clear.'
          );
        }
      },
      {
        id: 'bop_upper',
        label: 'Upper Pipe Ram (2-3/8"–5")',
        stateText: bopeState.upperPipeRamOpen ? 'OPEN' : 'SEALED ON PIPE',
        actionHint: bopeState.upperPipeRamOpen ? 'Click to Close Pipe Ram' : 'Click to Open Pipe Ram',
        leftPct: 50,
        topPct: 44,
        status: bopeState.upperPipeRamOpen ? 'warn' : 'ok',
        onClick: () => {
          const closing = bopeState.upperPipeRamOpen;
          toggleRam('upper');
          flashFeedback(
            closing
              ? 'Upper Pipe Ram CLOSED hydraulically around drill pipe — well shut-in (14 CCR § 1722.5).'
              : 'Upper Pipe Ram OPENED.'
          );
        }
      },
      {
        id: 'bop_lower',
        label: 'Lower Blind / Shear Ram',
        stateText: bopeState.lowerBlindRamOpen ? 'OPEN' : 'SHEARED SHUT',
        actionHint: bopeState.lowerBlindRamOpen ? 'Click to Close Blind Ram' : 'Click to Open Blind Ram',
        leftPct: 50,
        topPct: 62,
        status: bopeState.lowerBlindRamOpen ? 'ok' : 'alert',
        onClick: () => {
          const closing = bopeState.lowerBlindRamOpen;
          toggleRam('lower');
          flashFeedback(
            closing
              ? 'Lower Blind/Shear Ram SEALED full open bore — emergency isolation active!'
              : 'Lower Blind/Shear Ram OPENED.'
          );
        }
      },
      {
        id: 'bop_vbr',
        label: 'Lowermost VBR Ram',
        stateText: bopeState.lowermostVbrOpen ? 'OPEN' : 'SEALED',
        actionHint: bopeState.lowermostVbrOpen ? 'Click to Close VBR' : 'Click to Open VBR',
        leftPct: 50,
        topPct: 79,
        status: bopeState.lowermostVbrOpen ? 'ok' : 'warn',
        onClick: () => {
          const closing = bopeState.lowermostVbrOpen;
          toggleRam('vbr');
          flashFeedback(
            closing
              ? 'Variable Bore Ram (VBR) CLOSED — secondary backup barrier engaged.'
              : 'Variable Bore Ram (VBR) OPENED.'
          );
        }
      },
      {
        id: 'bop_hcr',
        label: 'HCR Hydraulic Choke Valve',
        stateText: bopeState.hcrChokeValveOpen ? 'OPEN (FLOWING)' : 'CLOSED',
        actionHint: bopeState.hcrChokeValveOpen ? 'Click to Close HCR' : 'Click to Open HCR to Choke',
        leftPct: 78,
        topPct: 54,
        status: bopeState.hcrChokeValveOpen ? 'warn' : 'ok',
        onClick: () => {
          const opening = !bopeState.hcrChokeValveOpen;
          toggleRam('hcr');
          flashFeedback(
            opening
              ? 'HCR Hydraulic Choke Valve OPENED — routing controlled pressure to choke manifold.'
              : 'HCR Hydraulic Choke Valve CLOSED — choke line isolated.'
          );
        }
      },
      {
        id: 'bop_kill',
        label: 'Kill Line Master Valve',
        stateText: bopeState.killLineMasterOpen ? 'OPEN' : 'CLOSED',
        actionHint: bopeState.killLineMasterOpen ? 'Click to Close Kill Line' : 'Click to Open Kill Line',
        leftPct: 21,
        topPct: 56,
        status: bopeState.killLineMasterOpen ? 'warn' : 'ok',
        onClick: () => {
          const opening = !bopeState.killLineMasterOpen;
          toggleRam('kill');
          flashFeedback(
            opening
              ? 'Kill Line Master Valve OPENED — kill pump aligned to wellbore spool.'
              : 'Kill Line Master Valve CLOSED.'
          );
        }
      }
    ];
  } else if (activeVisualApp === 'bope_nipple_up') {
    heroImage = WELL_ABD_IMAGES.realBopeNippleUp;
    title = 'BOPE Casinghead Nipple-Up, BX-154 Ring Gasket & Cross-Star Torquing';
    subtitle = 'API Spec 6A · Click Hoist, Gasket Groove, Flange Studs & Pressure Test Plug Directly';

    badges = [
      {
        label: 'HOIST ELEVATION',
        value: `${nippleUpState.hoistHeightFt.toFixed(1)} ft ${nippleUpState.isLanded ? '(LANDED)' : '(SUSPENDED)'}`,
        status: nippleUpState.isLanded ? 'ok' : 'warn'
      },
      {
        label: 'BX-154 RING GASKET',
        value: `${nippleUpState.gasketType.toUpperCase()} (${nippleUpState.gasketCondition.toUpperCase()})`,
        status: nippleUpState.gasketType === 'BX-154' && nippleUpState.gasketCondition === 'clean' ? 'ok' : 'alert'
      },
      {
        label: '12 FLANGE STUDS',
        value: `${nippleUpState.torquedStuds.length}/12 · ${nippleUpState.currentTorqueFtLbs} ft-lb`,
        status: nippleUpState.torquedStuds.length === 12 ? 'ok' : 'warn'
      },
      {
        label: 'HYDROSTATIC TEST',
        value: nippleUpState.pressureTestStatus.toUpperCase(),
        status: nippleUpState.pressureTestStatus === 'passed' ? 'ok' : nippleUpState.pressureTestStatus === 'leaking' ? 'alert' : 'warn'
      }
    ];

    hotspots = [
      {
        id: 'nu_hoist',
        label: 'Suspended BOPE Stack',
        stateText: nippleUpState.isLanded ? 'LANDED 0.0 ft' : `ELEV ${nippleUpState.hoistHeightFt.toFixed(1)} ft`,
        actionHint: nippleUpState.isLanded ? 'Click to Raise Stack (2.5 ft)' : 'Click to Align & Land on Flange',
        leftPct: 50,
        topPct: 26,
        status: nippleUpState.isLanded ? 'ok' : 'warn',
        onClick: () => {
          audioSynth.playRamActuation();
          if (!nippleUpState.isLanded) {
            snapToCenterAlignment();
            setHoistElevation(0);
            flashFeedback('BOPE stack aligned dead-center and lowered smoothly onto casinghead flange (0.0 ft).');
          } else {
            setHoistElevation(2.5);
            flashFeedback('BOPE stack hoisted 2.5 ft above casinghead for ring groove inspection.');
          }
        }
      },
      {
        id: 'nu_gasket',
        label: 'API BX-154 Ring Groove',
        stateText: `${nippleUpState.gasketType} (${nippleUpState.gasketCondition})`,
        actionHint: 'Click to Inspect & Seat Clean BX-154 Gasket',
        leftPct: 50,
        topPct: 53,
        status: nippleUpState.gasketType === 'BX-154' && nippleUpState.gasketCondition === 'clean' ? 'ok' : 'alert',
        onClick: () => {
          audioSynth.playValveClunk();
          selectNippleUpGasket('BX-154', 'clean');
          flashFeedback('Clean, un-nicked API BX-154 metallic ring gasket seated flush in 6A groove.');
        }
      },
      {
        id: 'nu_studs',
        label: '12 Flange Studs (Cross-Star)',
        stateText: `${nippleUpState.torquedStuds.length}/12 TORQUED`,
        actionHint: 'Click to Torque All 12 Studs in Cross-Star Pattern (1,450 ft-lb)',
        leftPct: 26,
        topPct: 68,
        status: nippleUpState.torquedStuds.length === 12 ? 'ok' : 'warn',
        onClick: () => {
          audioSynth.playSuccessChime();
          torqueAllStudsStarPattern();
          flashFeedback('All 12 flange studs torqued evenly in API cross-star sequence to 1,450 ft-lb.');
        }
      },
      {
        id: 'nu_test',
        label: 'Test Plug & Hydrostatic Pump',
        stateText: nippleUpState.pressureTestStatus.toUpperCase(),
        actionHint: !nippleUpState.testPlugSeated
          ? 'Click to Seat Test Plug'
          : 'Click to Run 250 / 5,000 psi Witness Test',
        leftPct: 75,
        topPct: 68,
        status: nippleUpState.pressureTestStatus === 'passed' ? 'ok' : nippleUpState.pressureTestStatus === 'leaking' ? 'alert' : 'warn',
        onClick: () => {
          if (!nippleUpState.testPlugSeated) {
            toggleNippleUpTestPlug();
            flashFeedback('Casinghead Test Plug seated — click again to run 250 psi low / 5,000 psi high witness test.');
          } else {
            startNippleUpPressureTest('high');
            flashFeedback('Initiated 5,000 psi High-Pressure BOPE Hydrostatic Witness Test (14 CCR § 1722.5).');
          }
        }
      }
    ];
  } else if (activeVisualApp === 'koomey') {
    heroImage = WELL_ABD_IMAGES.realKoomeySkid;
    title = 'Koomey 16-Bottle Hydraulic Accumulator Skid — Live 2-Minute Drawdown';
    subtitle = 'DOGGR Manual M07 · Click Electric Triplex Pump & 4-Way Drawdown Levers Directly';

    badges = [
      {
        label: 'ACCUMULATOR PSI',
        value: `${koomeyState.accumulatorPsi} psi (Min 1,200)`,
        status: koomeyState.accumulatorPsi >= 1200 ? 'ok' : 'alert'
      },
      {
        label: 'MANIFOLD / ANNULAR',
        value: `${koomeyState.manifoldPsi} / ${koomeyState.annularRegPsi} psi`,
        status: 'ok'
      },
      {
        label: 'TRIPLEX PUMP POWER',
        value: koomeyState.powerOn ? 'POWER ON (RECHARGING)' : 'POWER CUT (TEST ISOLATED)',
        status: koomeyState.powerOn ? 'warn' : 'ok'
      },
      {
        label: 'DRAWDOWN SEQUENCE',
        value: `Step ${koomeyState.drawdownStep}/7 · ${koomeyState.usableFluidGallons} gal`,
        status: koomeyState.accumulatorPsi >= 1200 ? 'ok' : 'alert'
      }
    ];

    hotspots = [
      {
        id: 'km_pump',
        label: 'Electric Triplex Recharge Pump',
        stateText: koomeyState.powerOn ? 'POWER ON' : 'ISOLATED (OFF)',
        actionHint: koomeyState.powerOn
          ? 'Click to Cut Pump Power (Required Before Drawdown)'
          : 'Click to Restore Pump Power',
        leftPct: 24,
        topPct: 58,
        status: koomeyState.powerOn ? 'warn' : 'ok',
        onClick: () => {
          const turningOff = koomeyState.powerOn;
          toggleTriplexPump();
          flashFeedback(
            turningOff
              ? 'Triplex Recharge Pump ISOLATED — accumulator bottles now running strictly on stored N2 energy.'
              : 'Triplex Recharge Pump RESTORED — recharging bottles toward 3,000 psi.'
          );
        }
      },
      {
        id: 'km_levers',
        label: '4-Way Control Manifold Levers',
        stateText: `STEP ${koomeyState.drawdownStep} OF 7`,
        actionHint:
          koomeyState.drawdownStep < 7
            ? 'Click to Throw Next 4-Way Valve (Close/Open Ram)'
            : 'Click to Reset 2-Min Drawdown',
        leftPct: 62,
        topPct: 54,
        status: koomeyState.accumulatorPsi >= 1200 ? 'ok' : 'alert',
        onClick: () => {
          if (koomeyState.drawdownStep < 7) {
            advanceDrawdownStep();
            flashFeedback(
              `Executed Drawdown Step ${koomeyState.drawdownStep + 1}/7 — Boyle's Law stored fluid drawn from 16 N2 bottles!`
            );
          } else {
            resetDrawdownTest();
            flashFeedback('Koomey 16-bottle accumulator reset to 3,000 psi full charge.');
          }
        }
      },
      {
        id: 'km_gauges',
        label: 'Accumulator / Manifold Gauges',
        stateText: `${koomeyState.accumulatorPsi} PSI`,
        actionHint: 'Click to Reset & Recharge to 3,000 psi',
        leftPct: 76,
        topPct: 30,
        status: koomeyState.accumulatorPsi >= 1200 ? 'ok' : 'alert',
        onClick: () => {
          resetDrawdownTest();
          flashFeedback('Recharged Koomey accumulator bank back to 3,000 psi nominal pressure.');
        }
      }
    ];
  } else if (activeVisualApp === 'wellhead') {
    heroImage = WELL_ABD_IMAGES.realWellheadTree;
    title = 'Production Wellhead Christmas Tree & Emergency Shutdown (ESD)';
    subtitle = '14 CCR § 1724.3–1724.4 · Click ESD Actuator, Master Valves & Wing Valves Directly';

    badges = [
      {
        label: 'HYDRAULIC ESD SYSTEM',
        value: wellheadState.esdTriggered ? 'TRIPPED · FAIL-SAFE SHUT' : 'ARMED · FLOWING',
        status: wellheadState.esdTriggered ? 'alert' : 'ok'
      },
      {
        label: 'UPPER / LOWER MASTER',
        value: `${wellheadState.upperMasterOpen ? 'OPEN' : 'CLOSED'} / ${wellheadState.lowerMasterOpen ? 'OPEN' : 'CLOSED'}`,
        status: !wellheadState.upperMasterOpen ? 'warn' : 'ok'
      },
      {
        label: 'SCSSV DOWNHOLE VALVE',
        value: wellheadState.scssvOpen ? 'OPEN (1,500 psi)' : 'SHUT-IN (<30s)',
        status: wellheadState.scssvOpen ? 'ok' : 'warn'
      },
      {
        label: 'FLOWLINE PRESSURE',
        value: `${wellheadState.flowlinePressurePsi} psi`,
        status: wellheadState.flowlinePressurePsi === 0 ? 'warn' : 'ok'
      }
    ];

    hotspots = [
      {
        id: 'wh_esd',
        label: 'Yellow Hydraulic ESD Actuator',
        stateText: wellheadState.esdTriggered ? 'ESD TRIPPED' : 'ARMED',
        actionHint: wellheadState.esdTriggered ? 'Click to Reset & Re-Arm ESD' : 'Click to Trip Emergency Shutdown',
        leftPct: 26,
        topPct: 48,
        status: wellheadState.esdTriggered ? 'alert' : 'warn',
        onClick: () => {
          if (wellheadState.esdTriggered) {
            toggleWellheadValve('resetEsd');
            flashFeedback('Hydraulic ESD reset — control pressure restored, ready to reopen master/wing valves.');
          } else {
            triggerESD();
            flashFeedback('ESD TRIPPED! Upper Master, Production Wing & Downhole SCSSV slammed fail-safe closed (0 psi flowline).');
          }
        }
      },
      {
        id: 'wh_upper_master',
        label: 'Upper Master Valve',
        stateText: wellheadState.upperMasterOpen ? 'OPEN' : 'CLOSED',
        actionHint: wellheadState.upperMasterOpen ? 'Click to Close Upper Master' : 'Click to Open Upper Master',
        leftPct: 50,
        topPct: 56,
        status: wellheadState.upperMasterOpen ? 'ok' : 'warn',
        onClick: () => {
          const closing = wellheadState.upperMasterOpen;
          toggleWellheadValve('upperMaster');
          flashFeedback(
            closing
              ? 'Upper Master Valve CLOSED — primary vertical wellhead barrier sealed.'
              : 'Upper Master Valve OPENED.'
          );
        }
      },
      {
        id: 'wh_lower_master',
        label: 'Lower Master Valve',
        stateText: wellheadState.lowerMasterOpen ? 'OPEN' : 'CLOSED',
        actionHint: wellheadState.lowerMasterOpen ? 'Click to Close Lower Master' : 'Click to Open Lower Master',
        leftPct: 50,
        topPct: 76,
        status: wellheadState.lowerMasterOpen ? 'ok' : 'warn',
        onClick: () => {
          const closing = wellheadState.lowerMasterOpen;
          toggleWellheadValve('lowerMaster');
          flashFeedback(
            closing
              ? 'Lower Master Valve CLOSED — secondary wellhead isolation achieved.'
              : 'Lower Master Valve OPENED.'
          );
        }
      },
      {
        id: 'wh_prod_wing',
        label: 'Production Wing Valve',
        stateText: wellheadState.productionWingOpen ? 'OPEN (FLOWING)' : 'CLOSED',
        actionHint: wellheadState.productionWingOpen ? 'Click to Shut-In Production Wing' : 'Click to Open Production Wing',
        leftPct: 74,
        topPct: 44,
        status: wellheadState.productionWingOpen ? 'ok' : 'warn',
        onClick: () => {
          const closing = wellheadState.productionWingOpen;
          toggleWellheadValve('prodWing');
          flashFeedback(
            closing
              ? 'Production Wing Valve CLOSED — sales flowline pressure dropped to 0 psi.'
              : 'Production Wing Valve OPENED — flowline pressurized to 850 psi.'
          );
        }
      }
    ];
  } else if (activeVisualApp === 'environmental') {
    heroImage = WELL_ABD_IMAGES.realEnvironmentalLease;
    title = 'Environmental Tank Battery Lease — FLIR OGI Methane & 110% Berm Inspection';
    subtitle = '14 CCR § 1775–1777 · Click Tank T-101 Thief Hatch & FLIR Thermal Camera Directly';

    badges = [
      {
        label: 'FLIR GF320 OGI CAMERA',
        value: environmentalState.thermalOgiActive ? 'IR THERMAL ACTIVE' : 'OPTICAL DAYLIGHT',
        status: environmentalState.thermalOgiActive ? 'warn' : 'ok'
      },
      {
        label: 'TANK T-101 THIEF HATCH',
        value: environmentalState.thiefHatchOpen ? 'UNLATCHED (VENTING!)' : 'LATCHED & SEALED',
        status: environmentalState.thiefHatchOpen ? 'alert' : 'ok'
      },
      {
        label: 'EPA METHOD 21 VOC',
        value: `${environmentalState.vocPpmConcentration} ppm (Limit 500)`,
        status: environmentalState.vocPpmConcentration < 500 ? 'ok' : 'alert'
      },
      {
        label: 'SECONDARY BERM 110%',
        value: environmentalState.bermCapacityCompliant ? 'COMPLIANT (≥110% + 25YR)' : 'DEFICIENT (<110%)',
        status: environmentalState.bermCapacityCompliant ? 'ok' : 'alert'
      }
    ];

    hotspots = [
      {
        id: 'env_thief_hatch',
        label: 'Tank T-101 Roof Thief Hatch',
        stateText: environmentalState.thiefHatchOpen ? 'OPEN — LEAKING CH₄' : 'LATCHED CLOSED',
        actionHint: environmentalState.thiefHatchOpen
          ? 'Click to Latch Thief Hatch & Stop Leak'
          : 'Click to Simulate Unlatched Hatch Leak',
        leftPct: 37,
        topPct: 26,
        status: environmentalState.thiefHatchOpen ? 'alert' : 'ok',
        onClick: () => {
          const closing = environmentalState.thiefHatchOpen;
          toggleThiefHatch();
          flashFeedback(
            closing
              ? 'Tank T-101 Thief Hatch LATCHED SEALED — fugitive VOC dropped below 500 ppm EPA Method 21 threshold!'
              : 'WARNING: Tank T-101 Thief Hatch UNLATCHED — fugitive methane plume venting (toggle FLIR OGI to witness)!'
          );
        }
      },
      {
        id: 'env_flir',
        label: 'FLIR GF320 OGI Optical Gas Imaging',
        stateText: environmentalState.thermalOgiActive ? 'IR THERMAL ON' : 'DAYLIGHT VIEW',
        actionHint: environmentalState.thermalOgiActive
          ? 'Click to Switch to Daylight Optical'
          : 'Click to Aim FLIR OGI Thermal Camera',
        leftPct: 72,
        topPct: 35,
        status: environmentalState.thermalOgiActive ? 'warn' : 'ok',
        onClick: () => {
          const enabling = !environmentalState.thermalOgiActive;
          toggleThermalOgi();
          flashFeedback(
            enabling
              ? 'FLIR GF320 OGI Thermal Spectrum ACTIVE — invisible methane plumes revealed at 3.2–3.4 µm!'
              : 'Returned to standard optical daylight inspection view.'
          );
        }
      },
      {
        id: 'env_berm',
        label: '110% Secondary Containment Berm',
        stateText: environmentalState.bermCapacityCompliant ? 'VERIFIED PASS' : 'CAPACITY VIOLATION',
        actionHint: 'Click to Inspect Berm Wall & Drain Valve',
        leftPct: 50,
        topPct: 78,
        status: environmentalState.bermCapacityCompliant ? 'ok' : 'alert',
        onClick: () => {
          audioSynth.playSwitchClick();
          flashFeedback(
            `Secondary Containment Berm (${environmentalState.bermLengthFt}' × ${environmentalState.bermWidthFt}' × ${environmentalState.bermHeightFt}') audited per 14 CCR § 1775: ${
              environmentalState.bermCapacityCompliant ? 'MEETS ≥110% + 25-yr storm!' : 'NON-COMPLIANT!'
            }`
          );
        }
      }
    ];
  } else if (activeVisualApp === 'uic') {
    heroImage = WELL_ABD_IMAGES.realWellheadTree;
    title = 'Class II UIC Mechanical Integrity Test (SAPT) & Barton Chart Recorder';
    subtitle = '14 CCR § 1724.10 · Click Annulus Injection Valve & Circular Barton Chart Directly';

    badges = [
      {
        label: 'ANNULUS TEST PSI',
        value: `${uicState.annulusPressurePsi} psi (Min 500)`,
        status: uicState.annulusPressurePsi >= 500 ? 'ok' : 'alert'
      },
      {
        label: '15-MIN BLEED-OFF',
        value: `${uicState.currentBleedOffPercent}% (<10% PASS)`,
        status: uicState.currentBleedOffPercent < 10 ? 'ok' : 'alert'
      },
      {
        label: 'BARTON CHART PEN',
        value: uicState.chartRecorderRunning ? 'RECORDING 15-MIN' : 'STANDBY',
        status: uicState.chartRecorderRunning ? 'ok' : 'warn'
      },
      {
        label: 'PACKER & MASIP',
        value: uicState.packerSeated ? 'PACKER SEATED (PASS)' : 'PACKER LEAKING',
        status: uicState.packerSeated ? 'ok' : 'alert'
      }
    ];

    hotspots = [
      {
        id: 'uic_annulus',
        label: 'Annulus Test Valve (Casing/Tubing)',
        stateText: `${uicState.annulusPressurePsi} PSI`,
        actionHint:
          uicState.annulusPressurePsi < 500
            ? 'Click to Pressurize Annulus to 500 psi'
            : 'Click to Simulate Bleed-Off Drop (410 psi)',
        leftPct: 30,
        topPct: 62,
        status: uicState.annulusPressurePsi >= 500 ? 'ok' : 'alert',
        onClick: () => {
          audioSynth.playRamActuation();
          if (uicState.annulusPressurePsi < 500) {
            setAnnulusPressure(500);
            flashFeedback('Annulus pressurized cleanly to 500 psi minimum SAPT test threshold (14 CCR § 1724.10).');
          } else {
            setAnnulusPressure(410);
            flashFeedback('Simulated annulus bleed-off to 410 psi (>10% drop) — indicates potential packer or tubing leak!');
          }
        }
      },
      {
        id: 'uic_barton',
        label: 'Barton 15-Min Circular Chart Recorder',
        stateText: uicState.chartRecorderRunning ? 'RECORDING' : 'PAUSED',
        actionHint: uicState.chartRecorderRunning
          ? 'Click to Pause Barton Chart'
          : 'Click to Start 15-Min SAPT Witness Trace',
        leftPct: 72,
        topPct: 50,
        status: uicState.chartRecorderRunning ? 'ok' : 'warn',
        onClick: () => {
          const starting = !uicState.chartRecorderRunning;
          toggleChartRecorder();
          flashFeedback(
            starting
              ? 'Barton Circular Chart Recorder STARTED — witnessing 15-minute SAPT annulus hold trace.'
              : 'Barton Circular Chart Recorder PAUSED — ready to photograph chart for WellSTAR FI form.'
          );
        }
      }
    ];
  }

  const handleCaptureEquipmentPhoto = () => {
    captureFieldPhoto(
      `${activeLesson.title} — ${badges.map((b) => `${b.label}: ${b.value}`).slice(0, 2).join(' | ')}`,
      heroImage
    );
    setPhotoSavedBanner(true);
    setTimeout(() => setPhotoSavedBanner(false), 3200);
  };

  return (
    <div className="relative w-full h-full bg-[#1D2731] flex flex-col overflow-hidden select-none">
      {/* Clean Top Viewport Toolbar: Active Module Mode, Live Phone AR, 3D Orbit, Zoom, Capture Photo & Focus */}
      <div className="z-20 shrink-0 px-3 py-1.5 bg-[#161F27] border-b border-[#526370]/50 flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex items-center gap-2">
          <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#243340] border border-[#526370]/60 text-white font-semibold">
            {isTraineeLocked ? (
              <Lock className="w-3.5 h-3.5 text-[#FDB515]" />
            ) : (
              <Shield className="w-3.5 h-3.5 text-[#00B0DA]" />
            )}
            <span>{isTraineeLocked ? 'Synced Live View' : 'Photorealistic Live View'}</span>
          </span>
          {onEnterLivePhoneAR && (
            <button
              onClick={() => {
                audioSynth.playSwitchClick();
                onEnterLivePhoneAR();
              }}
              className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#00B0DA] hover:bg-[#00B0DA]/90 text-slate-900 font-bold transition-colors"
              title="Project Interactive 3D Equipment Live in Front of You via Phone Camera AR"
            >
              <Video className="w-3.5 h-3.5" />
              <span>Live Phone AR</span>
            </button>
          )}
          <button
            onClick={() => {
              audioSynth.playSwitchClick();
              onSwitchTo3DAR();
            }}
            className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#243340] hover:bg-[#00B0DA] hover:text-slate-900 text-[#00B0DA] border border-[#00B0DA]/40 font-semibold transition-colors"
            title="Switch to Interactive 3D Orbit / Camera AR / VR View"
          >
            <Zap className="w-3.5 h-3.5" />
            <span>3D Orbit</span>
          </button>
        </div>

        <div className="flex items-center gap-1.5">
          {/* User Zoom Tool */}
          <div className="flex items-center gap-1 bg-[#243340] border border-[#526370]/50 rounded-lg px-2 py-0.5">
            <button onClick={() => setZoomPct((z) => Math.max(50, z - 20))} className="p-0.5 text-[#EBF1F5] hover:text-[#00B0DA]" title="Zoom Out">
              <ZoomOut className="w-3.5 h-3.5" />
            </button>
            <input
              type="range"
              min={50}
              max={240}
              step={5}
              value={zoomPct}
              onChange={(e) => setZoomPct(parseInt(e.target.value, 10))}
              className="w-16 accent-[#00B0DA] cursor-pointer"
              aria-label="Zoom Percentage"
            />
            <button onClick={() => setZoomPct((z) => Math.min(240, z + 20))} className="p-0.5 text-[#EBF1F5] hover:text-[#00B0DA]" title="Zoom In">
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
            <span className="font-mono text-[10px] text-[#00B0DA] w-8 text-right tabular-nums">{zoomPct}%</span>
            {zoomPct !== 100 && (
              <button onClick={resetView} className="p-0.5 text-[#DDD5C7] hover:text-white" title="Reset Zoom">
                <RotateCcw className="w-3 h-3" />
              </button>
            )}
          </div>

          {/* Directional Pan Controls (Shown only when zoomed in) */}
          {zoomPct > 100 && (
            <div className="flex items-center gap-0.5 bg-[#243340] border border-[#526370]/50 rounded-lg px-1 py-0.5">
              <button onClick={() => scrollByDelta(-220, 0)} className="p-0.5 text-[#EBF1F5]/80 hover:text-[#00B0DA]" title="Scroll Left"><ChevronLeft className="w-3.5 h-3.5" /></button>
              <button onClick={() => scrollByDelta(0, -180)} className="p-0.5 text-[#EBF1F5]/80 hover:text-[#00B0DA]" title="Scroll Up"><ChevronUp className="w-3.5 h-3.5" /></button>
              <button onClick={() => scrollByDelta(0, 180)} className="p-0.5 text-[#EBF1F5]/80 hover:text-[#00B0DA]" title="Scroll Down"><ChevronDown className="w-3.5 h-3.5" /></button>
              <button onClick={() => scrollByDelta(220, 0)} className="p-0.5 text-[#EBF1F5]/80 hover:text-[#00B0DA]" title="Scroll Right"><ChevronRight className="w-3.5 h-3.5" /></button>
            </div>
          )}

          <button
            onClick={handleCaptureEquipmentPhoto}
            className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#243340] hover:bg-[#779A3E] text-[#EBF1F5] hover:text-white border border-[#526370]/60 font-semibold transition-colors"
            title="Capture Field Inspection photo into WellSTAR"
          >
            <Camera className="w-3.5 h-3.5" />
            <span className="hidden md:inline">Capture Photo</span>
          </button>

          <button
            onClick={() => {
              audioSynth.playSwitchClick();
              onToggleUiMinimized();
            }}
            className={`flex items-center gap-1 px-2.5 py-1 rounded-lg font-semibold transition-colors ${
              uiMinimized
                ? 'bg-[#FDB515] text-slate-900'
                : 'bg-[#243340] hover:bg-[#3B7EA1] text-[#EBF1F5] border border-[#526370]/60'
            }`}
            title={uiMinimized ? 'Show Lesson Panel' : 'Focus Mode (Hide Lesson Panel)'}
          >
            {uiMinimized ? <Maximize2 className="w-3.5 h-3.5" /> : <Minimize2 className="w-3.5 h-3.5" />}
            <span className="hidden sm:inline">{uiMinimized ? 'Show Panel' : 'Focus'}</span>
          </button>
        </div>
      </div>

      {/* Scrollable & Zoomable Photorealistic Equipment Viewport */}
      <div ref={scrollRef} className="flex-1 overflow-auto p-4 pb-44">
        <div
          style={{
            width: `${Math.round(1020 * (zoomPct / 100))}px`,
            minWidth: `${Math.round(1020 * (zoomPct / 100))}px`
          }}
          className="mx-auto transition-all duration-150 space-y-2.5"
        >
          {/* Saved Photo Confirmation Strip */}
          {photoSavedBanner && (
            <div className="px-3.5 py-2 rounded-xl bg-[#1D2E20] border border-[#779A3E] flex items-center justify-between gap-2 text-xs">
              <div className="flex items-center gap-2 font-mono text-[#779A3E] font-bold">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>Timestamped Field Inspection photo saved &amp; attached to WellSTAR draft!</span>
              </div>
              <button
                onClick={() => setQaqcModalOpen(true)}
                className="px-2.5 py-1 rounded-lg bg-[#779A3E] hover:bg-[#688835] text-white font-bold text-[11px] flex items-center gap-1"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>Open WellSTAR &amp; FI Form</span>
              </button>
            </div>
          )}

          <div className="relative rounded-2xl overflow-hidden border border-[#526370]/60 bg-[#141C23] shadow-2xl">
            <div className="relative">
              <img
                src={heroImage}
                alt={title}
                referrerPolicy="no-referrer"
                className={`w-full max-h-[580px] object-cover block transition-all duration-500 ${
                  activeVisualApp === 'environmental' && environmentalState.thermalOgiActive
                    ? 'hue-rotate-180 contrast-150 saturate-200 brightness-90'
                    : ''
                }`}
              />

              {/* Subtle dark gradient scrim at top so title remains crisp over sunlit sky */}
              <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black/70 to-transparent pointer-events-none" />

              {/* BOPE Live Wellbore Flow / Seal Visual Banner */}
              {activeVisualApp === 'bope' && (
                <div className="absolute top-3 right-3 bg-[#161F27]/95 border border-[#526370]/80 rounded-xl p-2.5 font-mono text-[10px] shadow-xl max-w-[230px]">
                  <div className="text-[#00B0DA] font-bold uppercase flex items-center gap-1.5">
                    <Gauge className="w-3.5 h-3.5" />
                    <span>LIVE WELL CONTROL RESPONSE</span>
                  </div>
                  <div className="mt-1.5 space-y-1 tabular-nums">
                    <div className="flex justify-between">
                      <span className="text-[#DDD5C7]">Wellhead PSI:</span>
                      <span className="text-white font-bold">{bopeState.wellheadPsi} psi</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#DDD5C7]">Annulus Flow:</span>
                      <span className={bopeState.mudFlowGpm > 0 ? 'text-[#FDB515] font-bold' : 'text-[#779A3E] font-bold'}>
                        {bopeState.mudFlowGpm > 0 ? `${bopeState.mudFlowGpm} gpm FLOWING` : '0 gpm SEALED'}
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {/* Environmental Animated FLIR Methane Vapor Plume directly above Tank T-101 Thief Hatch */}
              {activeVisualApp === 'environmental' && environmentalState.thiefHatchOpen && (
                <div
                  style={{ left: '37%', top: '12%' }}
                  className="absolute -translate-x-1/2 pointer-events-none flex flex-col items-center"
                >
                  <div
                    className={`w-28 h-24 rounded-full blur-xl transition-opacity duration-500 ${
                      environmentalState.thermalOgiActive
                        ? 'bg-gradient-to-t from-[#ED4E33]/90 via-[#FDB515]/80 to-transparent opacity-95'
                        : 'bg-white/25 opacity-35'
                    }`}
                  />
                  {environmentalState.thermalOgiActive && (
                    <div className="px-2.5 py-1 rounded-lg bg-[#BB2031]/95 border border-[#FDB515] font-mono text-[10px] font-bold text-[#FDB515] shadow-xl flex items-center gap-1 -mt-8 whitespace-nowrap">
                      <Flame className="w-3.5 h-3.5 text-[#FDB515]" />
                      <span>FLIR PLUME: {environmentalState.vocPpmConcentration} ppm ({environmentalState.methaneLeakRateScfH} scf/h)</span>
                    </div>
                  )}
                </div>
              )}

              {/* UIC Live Circular Barton Chart SVG Overlay */}
              {activeVisualApp === 'uic' && (
                <div className="absolute top-3 right-3 bg-[#161F27]/95 border border-[#00B0DA] rounded-xl p-3 font-mono text-xs shadow-2xl flex items-center gap-3">
                  <svg viewBox="0 0 80 80" className="w-16 h-16 shrink-0">
                    <circle cx="40" cy="40" r="36" fill="#F8FAFC" stroke="#334155" strokeWidth="3" />
                    <circle cx="40" cy="40" r="28" fill="none" stroke="#CBD5E1" strokeWidth="1" />
                    <circle cx="40" cy="40" r="20" fill="none" stroke="#CBD5E1" strokeWidth="1" />
                    <circle cx="40" cy="40" r="12" fill="none" stroke="#CBD5E1" strokeWidth="1" />
                    <path
                      d={
                        uicState.annulusPressurePsi >= 500
                          ? 'M 40 12 A 28 28 0 1 1 18 22'
                          : 'M 40 12 Q 62 28 52 54'
                      }
                      fill="none"
                      stroke={uicState.annulusPressurePsi >= 500 ? '#16A34A' : '#DC2626'}
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                    <circle cx="40" cy="40" r="3.5" fill="#0F172A" />
                  </svg>
                  <div>
                    <div className="flex items-center gap-1.5 text-[#00B0DA] font-bold text-[10px]">
                      <Gauge className="w-3.5 h-3.5" />
                      <span>BARTON SAPT CHART</span>
                    </div>
                    <div className="text-lg font-bold text-white mt-0.5 tabular-nums">
                      {uicState.annulusPressurePsi} psi
                    </div>
                    <div className={uicState.currentBleedOffPercent < 10 ? 'text-[10px] text-[#779A3E]' : 'text-[10px] text-[#ED4E33] font-bold'}>
                      Bleed-Off: {uicState.currentBleedOffPercent}% · {uicState.chartRecorderRunning ? 'RECORDING' : 'READY'}
                    </div>
                  </div>
                </div>
              )}

              {/* DIRECT INTERACTIVE CLICKABLE EQUIPMENT HOTSPOTS */}
              {hotspots.map((spot) => {
                const borderColor =
                  spot.status === 'ok'
                    ? 'border-[#779A3E] hover:border-white'
                    : spot.status === 'warn'
                      ? 'border-[#FDB515] hover:border-white'
                      : 'border-[#ED4E33] hover:border-white';
                const stateColor =
                  spot.status === 'ok'
                    ? 'text-[#779A3E]'
                    : spot.status === 'warn'
                      ? 'text-[#FDB515]'
                      : 'text-[#ED4E33]';

                return (
                  <button
                    key={spot.id}
                    onClick={spot.onClick}
                    style={{ left: `${spot.leftPct}%`, top: `${spot.topPct}%` }}
                    title={spot.actionHint}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 group px-2.5 py-1.5 rounded-xl bg-[#161F27]/92 hover:bg-[#1E2C38] border-2 ${borderColor} shadow-2xl transition-all hover:scale-105 cursor-pointer text-left max-w-[215px]`}
                  >
                    <div className="flex items-center gap-1.5">
                      {spot.status === 'ok' ? (
                        <Lock className="w-3.5 h-3.5 text-[#779A3E] shrink-0" />
                      ) : spot.status === 'warn' ? (
                        <Crosshair className="w-3.5 h-3.5 text-[#FDB515] shrink-0" />
                      ) : (
                        <Unlock className="w-3.5 h-3.5 text-[#ED4E33] shrink-0" />
                      )}
                      <span className="font-serif font-bold text-[11px] text-white leading-tight whitespace-nowrap">
                        {spot.label}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-2 mt-0.5 font-mono text-[9px]">
                      <span className={`font-bold uppercase ${stateColor}`}>{spot.stateText}</span>
                      <span className="text-[#00B0DA] underline decoration-dotted">Actuate</span>
                    </div>
                  </button>
                );
              })}

              {/* Title Banner */}
              <div className="absolute top-3 left-3 bg-[#161F27]/92 border border-[#526370]/70 rounded-xl px-3.5 py-2 max-w-lg pointer-events-none">
                <div className="font-mono text-[10px] text-[#FDB515] font-bold uppercase">{subtitle}</div>
                <h2 className="font-serif font-bold text-sm text-white">{title}</h2>
              </div>

              {/* Live Reaction Banner along bottom of photo */}
              {actionFeedback && (
                <div className="absolute bottom-3 left-3 right-3 bg-[#161F27]/95 border border-[#00B0DA]/70 rounded-xl px-3.5 py-2 font-mono text-[11px] text-white flex items-center justify-between gap-3 shadow-2xl">
                  <div className="flex items-center gap-2">
                    <Wrench className="w-4 h-4 text-[#00B0DA] shrink-0" />
                    <span>{actionFeedback}</span>
                  </div>
                  <button
                    onClick={() => setActionFeedback('')}
                    className="text-[10px] text-[#DDD5C7] hover:text-white shrink-0"
                  >
                    Dismiss
                  </button>
                </div>
              )}
            </div>

            {/* Live Reactive Telemetry Strip */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2 p-3 bg-[#1B252E] border-t border-[#526370]/50 font-mono">
              {badges.map((b, idx) => (
                <div key={idx} className="bg-[#243340] p-2.5 rounded-xl border border-[#526370]/50">
                  <div className="text-[9px] text-[#DDD5C7] uppercase">{b.label}</div>
                  <div
                    className={`text-xs font-bold mt-0.5 flex items-center gap-1 tabular-nums ${
                      b.status === 'ok'
                        ? 'text-[#779A3E]'
                        : b.status === 'warn'
                          ? 'text-[#FDB515]'
                          : 'text-[#ED4E33]'
                    }`}
                  >
                    {b.status === 'ok' ? (
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                    ) : b.status === 'warn' ? (
                      <Power className="w-3.5 h-3.5 shrink-0" />
                    ) : (
                      <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                    )}
                    <span>{b.value}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
