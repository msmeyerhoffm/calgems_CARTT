/**
 * ThreeCanvas.tsx — Unified Cross-Platform WebXR & AR Canvas for CARTT
 * Supports:
 * 1. 3D Studio Mode (OrbitControls & Studio Rig)
 * 2. Desktop Video Passthrough AR (WebRTC Camera Feed)
 * 3. WebXR Immersive AR (Headset / Mobile ARCore)
 * 4. WebXR Immersive VR (360 Rig Floor & 6DOF Controllers)
 */

import React, { useRef, useEffect, useState, useCallback } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { useLesson } from '../context/LessonContext';
import { createBOPStackModel, BOPMeshReferences } from './models/BOPStackModel';
import { createBOPNippleUpModel, BOPNippleUpMeshReferences } from './models/BOPNippleUpModel';
import { createKoomeySkidModel, KoomeyMeshReferences } from './models/KoomeySkidModel';
import { createWellAbandonmentModel, WellboreMeshReferences } from './models/WellAbandonmentModel';
import { createWellheadTreeModel, WellheadMeshReferences } from './models/WellheadTreeModel';
import { createEnvironmentalFacilityModel, EnvironmentalMeshReferences } from './models/EnvironmentalFacilityModel';
import { createUICWellModel, UICMeshReferences } from './models/UICWellModel';
import { audioSynth } from '../utils/audioSynth';
import { evaluateFishingAttempt, PA_ENCYCLOPEDIA_ITEMS } from '../data/wellAbandonmentData';
import {
  Video,
  Glasses,
  Sparkles,
  Move3d,
  Compass,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  ChevronDown,
  Layers,
  Minimize2,
  Maximize2,
  Camera
} from 'lucide-react';

interface ThreeCanvasProps {
  uiMinimized?: boolean;
  onToggleUiMinimized?: () => void;
  onSwitchToPhotorealistic?: () => void;
}

export const ThreeCanvas: React.FC<ThreeCanvasProps> = ({
  uiMinimized = false,
  onToggleUiMinimized,
  onSwitchToPhotorealistic
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [cameraActive, setCameraActive] = useState<boolean>(false);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [scaleFactor, setScaleFactor] = useState<number>(1.0); // Scale slider for AR
  const [webxrSupported, setWebxrSupported] = useState<{ ar: boolean; vr: boolean }>({ ar: false, vr: false });

  const {
    spatialMode,
    setSpatialMode,
    activeVisualApp,
    bopeState,
    toggleRam,
    nippleUpState,
    koomeyState,
    toggleTriplexPump,
    advanceDrawdownStep,
    wellboreState,
    setWellboreState,
    wellheadState,
    triggerESD,
    toggleWellheadValve,
    environmentalState,
    toggleThiefHatch,
    toggleThermalOgi,
    uicState,
    activeLesson,
    activeHotspot,
    setActiveHotspot,
    captureFieldPhoto,
    setQaqcModalOpen
  } = useLesson();

  const [directFeedback, setDirectFeedback] = useState<string | null>(null);
  const feedbackTimerRef = useRef<number | null>(null);
  const showDirectFeedback = useCallback((msg: string) => {
    setDirectFeedback(msg);
    if (feedbackTimerRef.current) window.clearTimeout(feedbackTimerRef.current);
    feedbackTimerRef.current = window.setTimeout(() => setDirectFeedback(null), 3200);
  }, []);

  const wellboreStateRef = useRef(wellboreState);
  const activeLessonRef = useRef(activeLesson);
  const handlersRef = useRef({
    toggleRam,
    toggleThiefHatch,
    toggleThermalOgi,
    triggerESD,
    toggleWellheadValve,
    toggleTriplexPump,
    advanceDrawdownStep,
    showDirectFeedback
  });
  useEffect(() => {
    wellboreStateRef.current = wellboreState;
  }, [wellboreState]);
  useEffect(() => {
    activeLessonRef.current = activeLesson;
  }, [activeLesson]);
  useEffect(() => {
    handlersRef.current = {
      toggleRam,
      toggleThiefHatch,
      toggleThermalOgi,
      triggerESD,
      toggleWellheadValve,
      toggleTriplexPump,
      advanceDrawdownStep,
      showDirectFeedback
    };
  }, [
    toggleRam,
    toggleThiefHatch,
    toggleThermalOgi,
    triggerESD,
    toggleWellheadValve,
    toggleTriplexPump,
    advanceDrawdownStep,
    showDirectFeedback
  ]);

  // Three.js instances in ref to persist across React re-renders
  const sceneRef = useRef<THREE.Scene | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const modelHolderRef = useRef<THREE.Group | null>(null);
  const bopRef = useRef<BOPMeshReferences | null>(null);
  const nippleUpRef = useRef<BOPNippleUpMeshReferences | null>(null);
  const koomeyRef = useRef<KoomeyMeshReferences | null>(null);
  const wellboreRef = useRef<WellboreMeshReferences | null>(null);
  const wellheadRef = useRef<WellheadMeshReferences | null>(null);
  const environmentalRef = useRef<EnvironmentalMeshReferences | null>(null);
  const uicRef = useRef<UICMeshReferences | null>(null);
  const gridHelperRef = useRef<THREE.GridHelper | null>(null);
  const vrRigEnvironmentRef = useRef<THREE.Group | null>(null);
  const cameraTargetRef = useRef<{ theta: number; phi: number; radius: number; lookY: number } | null>(null);
  const applyCameraPresetRef = useRef<((theta: number, phi: number, radius: number, lookY: number) => void) | null>(null);
  const adjustCameraRef = useRef<((dTheta: number, dPhi: number, dRadius: number, dLookX: number, dLookY: number, reset?: boolean) => void) | null>(null);

  // Mobile Gyroscope State
  const [gyroActive, setGyroActive] = useState<boolean>(false);
  const [isTouchDevice, setIsTouchDevice] = useState<boolean>(false);

  useEffect(() => {
    setIsTouchDevice('ontouchstart' in window || navigator.maxTouchPoints > 0);
  }, []);

  // Check WebXR Device API availability
  useEffect(() => {
    if ('xr' in navigator && (navigator as unknown as { xr: XRSystem }).xr) {
      const xr = (navigator as unknown as { xr: XRSystem }).xr;
      Promise.all([
        xr.isSessionSupported('immersive-ar').catch(() => false),
        xr.isSessionSupported('immersive-vr').catch(() => false)
      ]).then(([arSupport, vrSupport]) => {
        setWebxrSupported({ ar: !!arSupport, vr: !!vrSupport });
      });
    }
  }, []);

  // WebRTC Camera Stream for Desktop/Laptop AR Mode
  const startCameraStream = useCallback(async () => {
    try {
      setCameraError(null);
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment', width: { ideal: 1920 }, height: { ideal: 1080 } }
      });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.play();
        setCameraActive(true);
      }
    } catch (err) {
      console.warn('Webcam stream not accessible:', err);
      setCameraError('Camera access required for AR Mode. Check browser permissions.');
      setCameraActive(false);
    }
  }, []);

  const stopCameraStream = useCallback(() => {
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach((track) => track.stop());
      videoRef.current.srcObject = null;
      setCameraActive(false);
    }
  }, []);

  // Start or stop camera feed on spatialMode change
  useEffect(() => {
    if (spatialMode === 'camera-ar') {
      startCameraStream();
    } else {
      stopCameraStream();
    }
  }, [spatialMode, startCameraStream, stopCameraStream]);

  // Three.js Lifecycle Initialization
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth;
    const height = container.clientHeight;

    // Scene
    const scene = new THREE.Scene();
    sceneRef.current = scene;

    // Camera
    const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 100);
    camera.position.set(0, 4.5, 9.5);
    cameraRef.current = camera;

    // Renderer (WebXR enabled + preserveDrawingBuffer for instant WellSTAR FI photo capture)
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      preserveDrawingBuffer: true,
      powerPreference: 'high-performance'
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.xr.enabled = true;
    rendererRef.current = renderer;

    container.appendChild(renderer.domElement);

    // Photorealistic PMREM Studio Reflections (makes brushed API steel & painted tools look real!)
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envRT = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envRT.texture;
    scene.environmentIntensity = 0.72;
    pmremGenerator.dispose();

    // Studio Lighting Rig
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.55);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.3);
    keyLight.position.set(6, 12, 7);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.width = 1024;
    keyLight.shadow.mapSize.height = 1024;
    keyLight.shadow.bias = -0.0005;
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0x00b0da, 0.45); // Pacific Cyan fill
    fillLight.position.set(-6, 6, -5);
    scene.add(fillLight);

    const hemiLight = new THREE.HemisphereLight(0xebf1f5, 0x1d2731, 0.5);
    scene.add(hemiLight);

    // Studio Ground Grid
    const grid = new THREE.GridHelper(18, 36, 0x00b0da, 0x3b7ea1);
    grid.position.y = 0;
    scene.add(grid);
    gridHelperRef.current = grid;

    // Soft Contact Shadow Plane directly under equipment
    const shadowGeo = new THREE.PlaneGeometry(10, 10);
    const shadowMat = new THREE.ShadowMaterial({ opacity: 0.35 });
    const shadowPlane = new THREE.Mesh(shadowGeo, shadowMat);
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.y = 0.01;
    shadowPlane.receiveShadow = true;
    scene.add(shadowPlane);

    // VR Rig Floor Environment (Skybox & Offshore Deck)
    const vrRig = new THREE.Group();
    vrRig.visible = false;
    const rigFloorGeo = new THREE.BoxGeometry(24, 0.4, 24);
    const rigFloorMat = new THREE.MeshStandardMaterial({ color: 0x323c46, metalness: 0.8, roughness: 0.4 });
    const rigFloor = new THREE.Mesh(rigFloorGeo, rigFloorMat);
    rigFloor.position.y = -0.2;
    rigFloor.receiveShadow = true;
    vrRig.add(rigFloor);

    // Safety railings around rig floor
    const railMat = new THREE.MeshStandardMaterial({ color: 0xfdb515, roughness: 0.5 }); // Safety Gold
    const railGeo = new THREE.CylinderGeometry(0.04, 0.04, 20, 8);
    const railN = new THREE.Mesh(railGeo, railMat);
    railN.rotation.z = Math.PI / 2;
    railN.position.set(0, 1.1, -10);
    vrRig.add(railN);
    scene.add(vrRig);
    vrRigEnvironmentRef.current = vrRig;

    // Master Model Holder Group
    const modelHolder = new THREE.Group();
    modelHolder.name = 'MODEL_HOLDER';
    scene.add(modelHolder);
    modelHolderRef.current = modelHolder;

    // Orbit Controls Implementation (Mouse Drag & Zoom)
    let isDragging = false;
    let prevMouseX = 0;
    let prevMouseY = 0;
    let sphericalTheta = 0.45;
    let sphericalPhi = Math.PI / 2.65;
    let sphericalRadius = 9.2;
    let cameraLookX = 0;
    let cameraLookY = 3.0;

    const updateCameraFromSpherical = () => {
      sphericalPhi = Math.max(0.15, Math.min(Math.PI / 2 - 0.02, sphericalPhi));
      sphericalRadius = Math.max(2.6, Math.min(22, sphericalRadius));
      camera.position.x = cameraLookX + sphericalRadius * Math.sin(sphericalPhi) * Math.sin(sphericalTheta);
      camera.position.y = Math.max(0.5, sphericalRadius * Math.cos(sphericalPhi) + cameraLookY);
      camera.position.z = sphericalRadius * Math.sin(sphericalPhi) * Math.cos(sphericalTheta);
      camera.lookAt(cameraLookX, cameraLookY, 0);
    };
    updateCameraFromSpherical();

    applyCameraPresetRef.current = (theta: number, phi: number, radius: number, lookY: number) => {
      cameraLookX = 0;
      cameraTargetRef.current = { theta, phi, radius, lookY };
    };

    adjustCameraRef.current = (dTheta, dPhi, dRadius, dLookX, dLookY, reset = false) => {
      cameraTargetRef.current = null;
      if (reset) {
        sphericalTheta = 0.45;
        sphericalPhi = Math.PI / 2.65;
        sphericalRadius = 9.2;
        cameraLookX = 0;
        cameraLookY = 3.0;
      } else {
        sphericalTheta += dTheta;
        sphericalPhi += dPhi;
        sphericalRadius += dRadius;
        cameraLookX = Math.max(-5, Math.min(5, cameraLookX + dLookX));
        cameraLookY = Math.max(0.5, Math.min(6.5, cameraLookY + dLookY));
      }
      updateCameraFromSpherical();
    };

    const onMouseDown = (e: MouseEvent) => {
      cameraTargetRef.current = null; // User takes direct orbit control
      isDragging = true;
      prevMouseX = e.clientX;
      prevMouseY = e.clientY;
    };

    const onMouseMove = (e: MouseEvent) => {
      if (!isDragging) return;
      const deltaX = e.clientX - prevMouseX;
      const deltaY = e.clientY - prevMouseY;
      prevMouseX = e.clientX;
      prevMouseY = e.clientY;

      sphericalTheta -= deltaX * 0.008;
      sphericalPhi -= deltaY * 0.008;
      updateCameraFromSpherical();
    };

    const onMouseUp = () => {
      isDragging = false;
    };

    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      cameraTargetRef.current = null;
      sphericalRadius += e.deltaY * 0.008;
      updateCameraFromSpherical();
    };

    // Mobile & Tablet Touch Controls: 1-finger orbit, 2-finger pinch zoom, and tap-to-actuate raycasting
    let touchStartX = 0;
    let touchStartY = 0;
    let touchDownPos = { x: 0, y: 0 };
    let touchDownTime = 0;
    let touchMovedDistance = 0;
    let isPinching = false;
    let initialPinchDistance = 1;
    let initialPinchRadius = sphericalRadius;
    let lastTouchTapTs = 0;

    const onTouchStart = (e: TouchEvent) => {
      cameraTargetRef.current = null;
      if (e.touches.length === 1) {
        isPinching = false;
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
        touchDownPos = { x: touchStartX, y: touchStartY };
        touchDownTime = performance.now();
        touchMovedDistance = 0;
      } else if (e.touches.length === 2) {
        isPinching = true;
        touchMovedDistance = 999; // Prevent pinch release from triggering a tap
        const dx = e.touches[0].clientX - e.touches[1].clientX;
        const dy = e.touches[0].clientY - e.touches[1].clientY;
        initialPinchDistance = Math.max(20, Math.hypot(dx, dy));
        initialPinchRadius = sphericalRadius;
      }
    };

    const onTouchMove = (e: TouchEvent) => {
      e.preventDefault();
      if (e.touches.length === 2 && isPinching) {
        const dx = e.touches[0].clientX - e.touches[1].clientX;
        const dy = e.touches[0].clientY - e.touches[1].clientY;
        const currentDist = Math.max(20, Math.hypot(dx, dy));
        sphericalRadius = initialPinchRadius * (initialPinchDistance / currentDist);
        updateCameraFromSpherical();
      } else if (e.touches.length === 1 && !isPinching) {
        const deltaX = e.touches[0].clientX - touchStartX;
        const deltaY = e.touches[0].clientY - touchStartY;
        touchMovedDistance += Math.hypot(deltaX, deltaY);
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
        sphericalTheta -= deltaX * 0.01;
        sphericalPhi -= deltaY * 0.01;
        updateCameraFromSpherical();
      }
    };

    // Raycasting for Direct 3D/AR/VR Equipment Actuation & Hotspot Selection
    const raycaster = new THREE.Raycaster();
    const mouseCoord = new THREE.Vector2();
    let pointerDownPos = { x: 0, y: 0 };

    const handleIntersectHit = (intersects: THREE.Intersection[]) => {
      if (intersects.length === 0) return;
      const currentWb = wellboreStateRef.current;
      const firstHit = intersects[0].object;
      const h = handlersRef.current;

      // 1. Direct 3D tool actuation when clicking any tool mesh in Tools Workshop
      if (currentWb.subView === 'tools_encyclopedia' && firstHit.userData?.interactiveTool) {
        const nextActive = !currentWb.encyclopediaActionActive;
        if (nextActive) {
          if (currentWb.selectedEncyclopediaItem === 'perforating_gun') audioSynth.playPerfBlast();
          else audioSynth.playRamActuation();
        } else {
          audioSynth.playSwitchClick();
        }
        setWellboreState((prev) => ({
          ...prev,
          encyclopediaActionActive: nextActive
        }));
        h.showDirectFeedback(nextActive ? '3D Tool Mechanism Actuated' : '3D Tool Mechanism Reset');
        return;
      }

      // 2. Direct 3D fishing run when clicking the fish or fishing tool in 3D cross-section
      if (currentWb.subView === 'fishing' && firstHit.userData?.interactiveFishing) {
        const res = evaluateFishingAttempt(currentWb.activeFishType, currentWb.selectedFishingTool);
        if (res.success) audioSynth.playSuccessChime();
        else audioSynth.playWarningBeep();
        setWellboreState((prev) => ({
          ...prev,
          fishStatus: res.success ? 'retrieved' : 'missed',
          fishingToolDepthFt: res.success ? 120 : prev.fishDepthFt - 80,
          fishingFeedback: `${res.title}: ${res.explanation}`
        }));
        h.showDirectFeedback(res.title);
        return;
      }

      // 3. Direct Equipment Actuation across BOPE, Environmental, Wellhead, and Koomey!
      let actionObj: THREE.Object3D | null = firstHit;
      while (actionObj && !actionObj.userData?.directAction && actionObj !== modelHolder) {
        actionObj = actionObj.parent;
      }
      const action = actionObj?.userData?.directAction as string | undefined;
      if (action) {
        if (action === 'bop_annular') {
          h.toggleRam('annular');
          h.showDirectFeedback('Annular Preventer Bag Cycled — Check Wellhead PSI');
          return;
        }
        if (action === 'bop_upper') {
          h.toggleRam('upper');
          h.showDirectFeedback('Upper Pipe Ram Hydraulic Pistons Cycled');
          return;
        }
        if (action === 'bop_lower') {
          h.toggleRam('lower');
          h.showDirectFeedback('Lower Blind/Shear Ram Actuated');
          return;
        }
        if (action === 'bop_vbr') {
          h.toggleRam('vbr');
          h.showDirectFeedback('Lowermost Variable Bore Ram (VBR) Cycled');
          return;
        }
        if (action === 'bop_hcr') {
          h.toggleRam('hcr');
          h.showDirectFeedback('HCR Hydraulic Choke Line Valve Cycled');
          return;
        }
        if (action === 'bop_kill') {
          h.toggleRam('kill');
          h.showDirectFeedback('Kill Line Master Valve Cycled');
          return;
        }
        if (action === 'env_thief_hatch') {
          h.toggleThiefHatch();
          h.showDirectFeedback('Tank T-101 Thief Hatch Actuated — Check FLIR Plume & VOC');
          return;
        }
        if (action === 'env_flir') {
          h.toggleThermalOgi();
          h.showDirectFeedback('FLIR GF320 Optical Gas Imaging (OGI) Mode Toggled');
          return;
        }
        if (action === 'wellhead_esd') {
          h.triggerESD();
          h.showDirectFeedback('Emergency Shutdown (ESD) Tripped — Master & SCSSV Closed');
          return;
        }
        if (action === 'wellhead_upper_master') {
          h.toggleWellheadValve('upperMaster');
          h.showDirectFeedback('Upper Hydraulic Master Valve Cycled');
          return;
        }
        if (action === 'wellhead_lower_master') {
          h.toggleWellheadValve('lowerMaster');
          h.showDirectFeedback('Lower Manual Master Gate Valve Cycled');
          return;
        }
        if (action === 'wellhead_prod_wing') {
          h.toggleWellheadValve('prodWing');
          h.showDirectFeedback('Production Wing Valve & Choke Cycled');
          return;
        }
        if (action === 'wellhead_kill_wing') {
          h.toggleWellheadValve('killWing');
          h.showDirectFeedback('Kill Wing Valve Cycled');
          return;
        }
        if (action === 'koomey_pump') {
          h.toggleTriplexPump();
          h.showDirectFeedback('Koomey Triplex Charge Pump Power Toggled');
          return;
        }
        if (action === 'koomey_drawdown') {
          h.advanceDrawdownStep();
          h.showDirectFeedback('Koomey 4-Way Manifold Lever Actuated (Next Drawdown Step)');
          return;
        }
      }

      // 4. Standard hotspot part selection
      let obj: THREE.Object3D | null = firstHit;
      while (obj && !obj.userData?.partId && obj !== modelHolder) {
        obj = obj.parent;
      }

      if (obj && obj.userData?.partId) {
        const matchedHotspot = activeLessonRef.current.hotspots.find(
          (hSpot) => hSpot.partId === obj!.userData.partId
        );
        if (matchedHotspot) {
          audioSynth.playSwitchClick();
          setActiveHotspot(matchedHotspot);
          return;
        }
      }

      // 5. Fallback tactile feedback when tapping any part of the active 3D wellbore model
      if (activeLessonRef.current.visualApp === 'wellbore') {
        audioSynth.playSwitchClick();
        const fallbackSpot = activeLessonRef.current.hotspots[0];
        if (fallbackSpot) {
          setActiveHotspot(fallbackSpot);
        }
        h.showDirectFeedback(
          `Terminator 3 Inspected · Step ${currentWb.programStep}/14 · TOC ${currentWb.bottomPlugTopFt.toLocaleString()}'`
        );
      }
    };

    const performRaycastAtClientPoint = (clientX: number, clientY: number) => {
      const rect = renderer.domElement.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      mouseCoord.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      mouseCoord.y = -((clientY - rect.top) / rect.height) * 2 + 1;

      raycaster.setFromCamera(mouseCoord, camera);
      const intersects = raycaster.intersectObjects(modelHolder.children, true);
      handleIntersectHit(intersects);
    };

    const onTouchEnd = (e: TouchEvent) => {
      if (!isPinching && e.changedTouches.length === 1) {
        const t = e.changedTouches[0];
        const totalMove = Math.max(
          touchMovedDistance,
          Math.hypot(t.clientX - touchDownPos.x, t.clientY - touchDownPos.y)
        );
        const duration = performance.now() - touchDownTime;
        if (totalMove < 16 && duration < 500) {
          lastTouchTapTs = performance.now();
          performRaycastAtClientPoint(t.clientX, t.clientY);
        }
      }
      if (e.touches.length < 2) {
        isPinching = false;
      }
    };

    const onPointerDownTrack = (e: MouseEvent) => {
      pointerDownPos = { x: e.clientX, y: e.clientY };
    };

    const onClick = (e: MouseEvent) => {
      // Prevent double-firing after touch tap on mobile browsers
      if (performance.now() - lastTouchTapTs < 550) return;
      // Ignore orbit drag releases
      if (Math.hypot(e.clientX - pointerDownPos.x, e.clientY - pointerDownPos.y) > 6) return;
      performRaycastAtClientPoint(e.clientX, e.clientY);
    };

    // WebXR VR/AR Controller Select Trigger (enables direct trigger-pull actuation in VR/AR headsets!)
    const tempMatrix = new THREE.Matrix4();
    const xrController0 = renderer.xr.getController(0);
    const xrController1 = renderer.xr.getController(1);
    const onXrSelect = (controller: THREE.Object3D) => {
      tempMatrix.identity().extractRotation(controller.matrixWorld);
      raycaster.ray.origin.setFromMatrixPosition(controller.matrixWorld);
      raycaster.ray.direction.set(0, 0, -1).applyMatrix4(tempMatrix);
      const intersects = raycaster.intersectObjects(modelHolder.children, true);
      handleIntersectHit(intersects);
    };
    xrController0.addEventListener('selectstart', () => onXrSelect(xrController0));
    xrController1.addEventListener('selectstart', () => onXrSelect(xrController1));
    scene.add(xrController0);
    scene.add(xrController1);

    const domEl = renderer.domElement;
    domEl.style.touchAction = 'none';
    domEl.addEventListener('mousedown', onMouseDown);
    domEl.addEventListener('mousedown', onPointerDownTrack);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);
    domEl.addEventListener('wheel', onWheel, { passive: false });
    domEl.addEventListener('touchstart', onTouchStart, { passive: true });
    domEl.addEventListener('touchmove', onTouchMove, { passive: false });
    domEl.addEventListener('touchend', onTouchEnd, { passive: true });
    domEl.addEventListener('click', onClick);

    // Responsive Resize Handler
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    // Render Animation Loop with smooth delta/elapsed timing for reactive subsurface, BOPE & FLIR physics
    const clock = new THREE.Clock();
    renderer.setAnimationLoop(() => {
      const delta = Math.min(0.05, clock.getDelta());
      const elapsed = clock.elapsedTime;

      // Smoothly ease toward active camera preset if requested
      if (cameraTargetRef.current) {
        const tgt = cameraTargetRef.current;
        const k = Math.min(1, delta * 5.0);
        sphericalTheta += (tgt.theta - sphericalTheta) * k;
        sphericalPhi += (tgt.phi - sphericalPhi) * k;
        sphericalRadius += (tgt.radius - sphericalRadius) * k;
        cameraLookY += (tgt.lookY - cameraLookY) * k;
        updateCameraFromSpherical();
        if (
          Math.abs(tgt.theta - sphericalTheta) < 0.005 &&
          Math.abs(tgt.radius - sphericalRadius) < 0.02 &&
          Math.abs(tgt.lookY - cameraLookY) < 0.02
        ) {
          cameraTargetRef.current = null;
        }
      }

      // Tick continuous reactive 3D animations across ALL modules
      if (wellboreRef.current) wellboreRef.current.animate(delta, elapsed);
      if (bopRef.current) bopRef.current.animate(delta, elapsed);
      if (environmentalRef.current) environmentalRef.current.animate(delta, elapsed);

      renderer.render(scene, camera);
    });

    return () => {
      renderer.setAnimationLoop(null);
      envRT.dispose();
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
      domEl.removeEventListener('mousedown', onMouseDown);
      domEl.removeEventListener('mousedown', onPointerDownTrack);
      domEl.removeEventListener('wheel', onWheel);
      domEl.removeEventListener('touchstart', onTouchStart);
      domEl.removeEventListener('touchmove', onTouchMove);
      domEl.removeEventListener('touchend', onTouchEnd);
      domEl.removeEventListener('click', onClick);

      if (container.contains(domEl)) {
        container.removeChild(domEl);
      }
      renderer.dispose();
      bopRef.current?.dispose();
      nippleUpRef.current?.dispose();
      koomeyRef.current?.dispose();
      wellboreRef.current?.dispose();
      wellheadRef.current?.dispose();
      environmentalRef.current?.dispose();
      uicRef.current?.dispose();
    };
  }, []);

  // Device orientation / Gyroscope listener for mobile phone walkaround
  useEffect(() => {
    if (!gyroActive) return;

    const handleOrientation = (e: DeviceOrientationEvent) => {
      if (e.gamma !== null && e.beta !== null && cameraRef.current) {
        const gammaRad = THREE.MathUtils.degToRad(e.gamma);
        const betaRad = THREE.MathUtils.degToRad(e.beta - 45); // comfortable phone hold angle
        cameraRef.current.rotation.y = -gammaRad * 0.6;
        cameraRef.current.rotation.x = -betaRad * 0.4;
      }
    };

    window.addEventListener('deviceorientation', handleOrientation);
    return () => {
      window.removeEventListener('deviceorientation', handleOrientation);
    };
  }, [gyroActive]);

  const toggleGyroLook = async () => {
    if (
      typeof (DeviceOrientationEvent as unknown as { requestPermission?: () => Promise<string> })
        .requestPermission === 'function'
    ) {
      try {
        const perm = await (
          DeviceOrientationEvent as unknown as { requestPermission: () => Promise<string> }
        ).requestPermission();
        if (perm === 'granted') {
          audioSynth.playSwitchClick();
          setGyroActive((prev) => !prev);
        }
      } catch (err) {
        console.warn('Gyro permission rejected:', err);
      }
    } else {
      audioSynth.playSwitchClick();
      setGyroActive((prev) => !prev);
    }
  };

  // Update Visual App Model when activeVisualApp changes
  useEffect(() => {
    const holder = modelHolderRef.current;
    if (!holder) return;

    // Clear previous children
    while (holder.children.length > 0) {
      holder.remove(holder.children[0]);
    }

    if (activeVisualApp === 'bope') {
      const bop = createBOPStackModel();
      bopRef.current = bop;
      nippleUpRef.current = null;
      koomeyRef.current = null;
      wellboreRef.current = null;
      holder.add(bop.rootGroup);
      holder.position.set(0, 0, 0);
      bop.updateKinematics(bopeState);
    } else if (activeVisualApp === 'bope_nipple_up') {
      const nippleUp = createBOPNippleUpModel();
      nippleUpRef.current = nippleUp;
      bopRef.current = null;
      koomeyRef.current = null;
      wellboreRef.current = null;
      holder.add(nippleUp.rootGroup);
      holder.position.set(0, 0, 0);
      nippleUp.updateKinematics(nippleUpState);
    } else if (activeVisualApp === 'koomey') {
      const koomey = createKoomeySkidModel();
      koomeyRef.current = koomey;
      bopRef.current = null;
      nippleUpRef.current = null;
      wellboreRef.current = null;
      holder.add(koomey.rootGroup);
      holder.position.set(0, 0, 0);
      koomey.updateKinematics(koomeyState);
    } else if (activeVisualApp === 'wellbore') {
      const wellbore = createWellAbandonmentModel();
      wellboreRef.current = wellbore;
      bopRef.current = null;
      nippleUpRef.current = null;
      koomeyRef.current = null;
      wellheadRef.current = null;
      environmentalRef.current = null;
      uicRef.current = null;
      holder.add(wellbore.rootGroup);
      holder.position.set(0, 0, 0);
      wellbore.updateKinematics(wellboreState);
    } else if (activeVisualApp === 'wellhead') {
      const wellhead = createWellheadTreeModel();
      wellheadRef.current = wellhead;
      bopRef.current = null;
      nippleUpRef.current = null;
      koomeyRef.current = null;
      wellboreRef.current = null;
      environmentalRef.current = null;
      uicRef.current = null;
      holder.add(wellhead.rootGroup);
      holder.position.set(0, 0, 0);
      wellhead.updateKinematics(wellheadState);
    } else if (activeVisualApp === 'environmental') {
      const env = createEnvironmentalFacilityModel();
      environmentalRef.current = env;
      bopRef.current = null;
      nippleUpRef.current = null;
      koomeyRef.current = null;
      wellboreRef.current = null;
      wellheadRef.current = null;
      uicRef.current = null;
      holder.add(env.rootGroup);
      holder.position.set(0, 0, 0);
      env.updateKinematics(environmentalState);
    } else if (activeVisualApp === 'uic') {
      const uic = createUICWellModel();
      uicRef.current = uic;
      bopRef.current = null;
      nippleUpRef.current = null;
      koomeyRef.current = null;
      wellboreRef.current = null;
      wellheadRef.current = null;
      environmentalRef.current = null;
      holder.add(uic.rootGroup);
      holder.position.set(0, 0, 0);
      uic.updateKinematics(uicState);
    }
  }, [activeVisualApp]);

  // Update physical kinematics on state changes
  useEffect(() => {
    if (activeVisualApp === 'bope' && bopRef.current) {
      bopRef.current.updateKinematics(bopeState);
    }
  }, [bopeState, activeVisualApp]);

  useEffect(() => {
    if (activeVisualApp === 'bope_nipple_up' && nippleUpRef.current) {
      nippleUpRef.current.updateKinematics(nippleUpState);
    }
  }, [nippleUpState, activeVisualApp]);

  useEffect(() => {
    if (activeVisualApp === 'koomey' && koomeyRef.current) {
      koomeyRef.current.updateKinematics(koomeyState);
    }
  }, [koomeyState, activeVisualApp]);

  useEffect(() => {
    if (activeVisualApp === 'wellbore' && wellboreRef.current) {
      wellboreRef.current.updateKinematics(wellboreState);
    }
  }, [wellboreState, activeVisualApp]);

  // Smooth camera preset framing for Terminator 3 cutaway, Top-Down Bore, 3D Cross-Section Fishing & Tools Workshop
  useEffect(() => {
    if (activeVisualApp !== 'wellbore' || !applyCameraPresetRef.current) return;
    if (wellboreState.cameraPreset === 'top_down') {
      applyCameraPresetRef.current(0.15, 0.18, 4.4, 4.95);
    } else if (wellboreState.subView === 'tools_encyclopedia' || wellboreState.cameraPreset === 'tool_closeup') {
      applyCameraPresetRef.current(0.32, Math.PI / 2.55, 6.2, 2.35);
    } else if (wellboreState.subView === 'fishing' || wellboreState.cameraPreset === 'fishing_closeup') {
      const fishY = 5.4 * (1 - Math.max(0, Math.min(6792, wellboreState.fishDepthFt)) / 6792);
      applyCameraPresetRef.current(0.68, Math.PI / 2.38, 4.1, Math.max(0.85, Math.min(4.8, fishY + 0.15)));
    } else if (wellboreState.cameraPreset === 'surface_bfw') {
      applyCameraPresetRef.current(0.58, Math.PI / 2.65, 6.2, 4.55);
    } else if (wellboreState.cameraPreset === 'hydrocarbon') {
      applyCameraPresetRef.current(0.58, Math.PI / 2.35, 5.6, 1.05);
    } else {
      applyCameraPresetRef.current(0.62, Math.PI / 2.6, 9.6, 3.05);
    }
  }, [activeVisualApp, wellboreState.cameraPreset, wellboreState.subView, wellboreState.fishDepthFt]);

  useEffect(() => {
    if (activeVisualApp === 'wellhead' && wellheadRef.current) {
      wellheadRef.current.updateKinematics(wellheadState);
    }
  }, [wellheadState, activeVisualApp]);

  useEffect(() => {
    if (activeVisualApp === 'environmental' && environmentalRef.current) {
      environmentalRef.current.updateKinematics(environmentalState);
    }
  }, [environmentalState, activeVisualApp]);

  useEffect(() => {
    if (activeVisualApp === 'uic' && uicRef.current) {
      uicRef.current.updateKinematics(uicState);
    }
  }, [uicState, activeVisualApp]);

  // Handle spatialMode UI updates (Grid, VR rig, AR scale)
  useEffect(() => {
    if (gridHelperRef.current) {
      gridHelperRef.current.visible = spatialMode === 'studio';
    }
    if (vrRigEnvironmentRef.current) {
      vrRigEnvironmentRef.current.visible = spatialMode === 'webxr-vr';
    }
    if (modelHolderRef.current) {
      // In AR mode, scale model based on scaleFactor (tabletop vs life-sized)
      const s = spatialMode === 'camera-ar' ? scaleFactor * 0.8 : 1.0;
      modelHolderRef.current.scale.set(s, s, s);
    }
  }, [spatialMode, scaleFactor]);

  // Request WebXR VR / AR Session
  const enterWebXRSession = async (type: 'immersive-ar' | 'immersive-vr') => {
    const renderer = rendererRef.current;
    if (!renderer || !('xr' in navigator)) return;

    try {
      const xr = (navigator as unknown as { xr: XRSystem }).xr;
      const session = await xr.requestSession(type, {
        optionalFeatures: ['local-floor', 'bounded-floor', 'hand-tracking']
      });
      await renderer.xr.setSession(session);
      setSpatialMode(type === 'immersive-ar' ? 'webxr-ar' : 'webxr-vr');
    } catch (err) {
      console.error('Failed to start WebXR session:', err);
    }
  };

  return (
    <div className="relative w-full h-full overflow-hidden bg-[#1D2731]">
      {/* Background WebRTC Video Stream for Desktop Camera AR */}
      <video
        ref={videoRef}
        autoPlay
        playsInline
        muted
        className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${
          spatialMode === 'camera-ar' && cameraActive ? 'opacity-100 z-0' : 'opacity-0 -z-10'
        }`}
      />

      {/* Camera Error Message */}
      {spatialMode === 'camera-ar' && cameraError && (
        <div className="absolute top-20 left-1/2 -translate-x-1/2 z-20 bg-[#BB2031]/90 text-white text-xs px-4 py-2 rounded-lg border border-[#BB2031] shadow-lg flex items-center gap-2">
          <span>{cameraError}</span>
        </div>
      )}

      {/* AR Tabletop / Floor Projection Reticle */}
      {spatialMode === 'camera-ar' && (
        <div className="absolute inset-0 pointer-events-none z-10 flex items-center justify-center">
          <div className="w-56 h-56 border-2 border-dashed border-[#00B0DA]/55 rounded-full flex items-center justify-center">
            <div className="w-16 h-16 border border-[#FDB515]/80 rounded-full flex items-center justify-center text-[10px] text-[#FDB515] font-mono">
              AR READY
            </div>
          </div>
          {/* AR Scale Slider Floating Pill */}
          <div className="absolute bottom-28 left-4 pointer-events-auto bg-[#1D2731]/90 backdrop-blur border border-[#526370]/50 px-3 py-2 rounded-lg text-xs flex items-center gap-2">
            <span className="text-[#DDD5C7] text-[11px] font-mono">Scale:</span>
            <input
              type="range"
              min="0.3"
              max="2.0"
              step="0.05"
              value={scaleFactor}
              onChange={(e) => setScaleFactor(parseFloat(e.target.value))}
              className="w-24 accent-[#00B0DA] cursor-pointer"
            />
            <span className="font-mono text-[#00B0DA] text-[11px]">{(scaleFactor * 100).toFixed(0)}%</span>
          </div>
        </div>
      )}

      {/* WebGL Canvas Container */}
      <div ref={containerRef} className="absolute inset-0 w-full h-full z-10" />

      {/* Spatial Mode + User Zoom & Pan Toolbar Floating at Top Center */}
      <div className="absolute top-3 left-1/2 -translate-x-1/2 z-30 flex flex-wrap items-center justify-center gap-1.5 px-2.5 py-1.5 bg-[#161F27]/95 border border-[#526370]/60 rounded-xl shadow-2xl max-w-[96vw]">
        {onSwitchToPhotorealistic && (
          <button
            onClick={() => {
              audioSynth.playSwitchClick();
              onSwitchToPhotorealistic();
            }}
            className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-bold bg-[#779A3E] hover:bg-[#688835] text-white shadow-sm"
          >
            <Layers className="w-3.5 h-3.5" />
            <span>Photorealistic View</span>
          </button>
        )}

        <button
          onClick={() => {
            audioSynth.playSwitchClick();
            setSpatialMode('studio');
          }}
          className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium transition-all ${
            spatialMode === 'studio'
              ? 'bg-[#3B7EA1] text-white shadow-sm'
              : 'text-[#EBF1F5]/80 hover:text-white hover:bg-[#243340]'
          }`}
        >
          <Move3d className="w-3.5 h-3.5" />
          <span>3D Orbit</span>
        </button>

        <button
          onClick={() => {
            audioSynth.playSwitchClick();
            setSpatialMode('camera-ar');
          }}
          className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium transition-all ${
            spatialMode === 'camera-ar'
              ? 'bg-[#00B0DA] text-slate-900 font-semibold shadow-sm'
              : 'text-[#EBF1F5]/80 hover:text-white hover:bg-[#243340]'
          }`}
        >
          <Video className="w-3.5 h-3.5" />
          <span>Camera AR</span>
        </button>

        {webxrSupported.ar && (
          <button
            onClick={() => enterWebXRSession('immersive-ar')}
            className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium transition-all ${
              spatialMode === 'webxr-ar'
                ? 'bg-[#779A3E] text-white shadow-sm'
                : 'text-[#EBF1F5]/80 hover:text-white hover:bg-[#243340]'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>WebXR AR</span>
          </button>
        )}

        <button
          onClick={() => {
            audioSynth.playSwitchClick();
            if (webxrSupported.vr) {
              enterWebXRSession('immersive-vr');
            } else {
              setSpatialMode('webxr-vr');
            }
          }}
          className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium transition-all ${
            spatialMode === 'webxr-vr'
              ? 'bg-[#FDB515] text-slate-900 font-semibold shadow-sm'
              : 'text-[#EBF1F5]/80 hover:text-white hover:bg-[#243340]'
          }`}
        >
          <Glasses className="w-3.5 h-3.5" />
          <span>VR Rig</span>
        </button>

        {/* Direct 3D User Zoom & Pan Controls */}
        <div className="flex items-center gap-0.5 pl-1.5 border-l border-[#526370]/50">
          <button
            onClick={() => adjustCameraRef.current?.(0, 0, 1.4, 0, 0)}
            className="p-1 rounded bg-[#243340] hover:bg-[#3B7EA1] text-white"
            title="Zoom Out"
          >
            <ZoomOut className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => adjustCameraRef.current?.(0, 0, -1.4, 0, 0)}
            className="p-1 rounded bg-[#243340] hover:bg-[#3B7EA1] text-white"
            title="Zoom In"
          >
            <ZoomIn className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => adjustCameraRef.current?.(0, 0, 0, -0.8, 0)}
            className="p-1 rounded bg-[#243340] hover:bg-[#3B7EA1] text-white"
            title="Pan Left"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => adjustCameraRef.current?.(0, 0, 0, 0.8, 0)}
            className="p-1 rounded bg-[#243340] hover:bg-[#3B7EA1] text-white"
            title="Pan Right to End of Model"
          >
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => adjustCameraRef.current?.(0, 0, 0, 0, 0.6)}
            className="p-1 rounded bg-[#243340] hover:bg-[#3B7EA1] text-white"
            title="Pan Up"
          >
            <ChevronUp className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => adjustCameraRef.current?.(0, 0, 0, 0, -0.6)}
            className="p-1 rounded bg-[#243340] hover:bg-[#3B7EA1] text-white"
            title="Pan Down"
          >
            <ChevronDown className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => adjustCameraRef.current?.(0, 0, 0, 0, 0, true)}
            className="p-1 rounded bg-[#243340] hover:bg-[#3B7EA1] text-[#DDD5C7]"
            title="Reset 3D Camera"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Mobile Gyroscope Look Toggle */}
        <button
          onClick={toggleGyroLook}
          className={`flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-medium transition-all ${
            gyroActive
              ? 'bg-[#779A3E] text-white'
              : 'text-[#EBF1F5]/80 hover:text-white hover:bg-[#243340]'
          }`}
          title="Tilt phone to look around equipment in 360 degrees"
        >
          <Compass className="w-3.5 h-3.5 text-[#FDB515]" />
          <span className="hidden sm:inline">{gyroActive ? 'Gyro: ON' : 'Gyro'}</span>
        </button>

        {/* Capture Live 3D/AR Witness Photo directly into WellSTAR FI Form */}
        <button
          onClick={() => {
            let snapUrl: string | undefined;
            try {
              snapUrl = rendererRef.current?.domElement.toDataURL('image/jpeg', 0.86);
            } catch {}
            captureFieldPhoto(`3D/AR Witness Snapshot — ${activeLesson.unitCode}`, snapUrl);
            showDirectFeedback('Witness Photo Captured & Attached to WellSTAR FI Form');
          }}
          className="flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold bg-[#3B7EA1] hover:bg-[#00B0DA] hover:text-slate-900 text-white transition-colors"
          title="Capture live 3D/AR snapshot and attach to WellSTAR FI form"
        >
          <Camera className="w-3.5 h-3.5" />
          <span>FI Photo</span>
        </button>

        {onToggleUiMinimized && (
          <button
            onClick={() => {
              audioSynth.playSwitchClick();
              onToggleUiMinimized();
            }}
            className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold ${
              uiMinimized
                ? 'bg-[#FDB515] text-slate-900'
                : 'bg-[#243340] hover:bg-[#3B7EA1] text-white'
            }`}
          >
            {uiMinimized ? <Maximize2 className="w-3.5 h-3.5" /> : <Minimize2 className="w-3.5 h-3.5" />}
            <span>{uiMinimized ? 'Restore UI' : 'Minimize All'}</span>
          </button>
        )}
      </div>

      {/* Live Direct-Click Feedback & Hint Banner for BOPE / Env / Wellhead / Koomey in 3D/AR/VR */}
      {directFeedback ? (
        <div className="absolute top-16 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-[#161F27]/95 border border-[#779A3E] text-white font-mono text-xs shadow-xl">
          <span className="text-[#779A3E] font-bold">ACTION:</span>
          <span>{directFeedback}</span>
          {directFeedback.includes('WellSTAR') && (
            <button
              onClick={() => setQaqcModalOpen(true)}
              className="ml-1 px-2 py-0.5 rounded bg-[#779A3E] text-white font-bold text-[10px]"
            >
              Open WellSTAR
            </button>
          )}
        </div>
      ) : (
        activeVisualApp !== 'wellbore' && (
          <div className="absolute top-16 left-1/2 -translate-x-1/2 z-20 px-3 py-1 rounded-lg bg-[#161F27]/90 border border-[#526370]/60 font-mono text-[11px] text-[#DDD5C7] pointer-events-none text-center max-w-[92vw]">
            {activeVisualApp === 'bope' &&
              'Tap or click Annular, Pipe Ram, Blind Ram, VBR, HCR Choke, or Kill Line directly · Pinch to zoom'}
            {activeVisualApp === 'environmental' &&
              'Tap or click Tank Roof Thief Hatch to latch/open or Tank Body to toggle FLIR OGI · Pinch to zoom'}
            {activeVisualApp === 'wellhead' &&
              'Tap or click ESD Station, Upper/Lower Master Valves, or Wing Valves directly · Pinch to zoom'}
            {activeVisualApp === 'koomey' &&
              'Tap or click Triplex Pump to cut power or 4-Way Levers to advance 2-Min Drawdown · Pinch to zoom'}
            {(activeVisualApp === 'bope_nipple_up' || activeVisualApp === 'uic') &&
              '1-finger drag to orbit 360° · 2-finger pinch to zoom · Tap equipment or use controls below'}
          </div>
        )
      )}

      {/* Interactive 3D Direct-Action HUD Pill for Tools Workshop & 3D Cross-Section Fishing */}
      {activeVisualApp === 'wellbore' &&
        (wellboreState.subView === 'tools_encyclopedia' || wellboreState.subView === 'fishing') && (
          <div className="absolute top-16 left-1/2 -translate-x-1/2 z-30 flex flex-wrap items-center gap-2 px-3 py-1.5 rounded-xl bg-[#161F27]/92 border border-[#00B0DA]/60 shadow-xl text-[11px] font-mono">
            {wellboreState.subView === 'tools_encyclopedia' ? (
              <>
                <span className="text-[#00B0DA] font-bold">
                  3D INTERACTIVE TOOL: {PA_ENCYCLOPEDIA_ITEMS.find((i) => i.id === wellboreState.selectedEncyclopediaItem)?.shortTag || 'P&A Tool'}
                </span>
                <span className="text-[#DDD5C7] hidden sm:inline">Click the 3D model directly to operate</span>
                <button
                  onClick={() => {
                    const next = !wellboreState.encyclopediaActionActive;
                    if (next) {
                      if (wellboreState.selectedEncyclopediaItem === 'perforating_gun') audioSynth.playPerfBlast();
                      else audioSynth.playRamActuation();
                    } else {
                      audioSynth.playSwitchClick();
                    }
                    setWellboreState((prev) => ({ ...prev, encyclopediaActionActive: next }));
                  }}
                  className={`px-2.5 py-1 rounded-lg font-bold ${
                    wellboreState.encyclopediaActionActive
                      ? 'bg-[#ED4E33] text-white'
                      : 'bg-[#779A3E] hover:bg-[#688835] text-white'
                  }`}
                >
                  {wellboreState.encyclopediaActionActive ? 'Reset Tool' : 'Operate in 3D'}
                </button>
              </>
            ) : (
              <>
                <span className="text-[#FDB515] font-bold">
                  3D CROSS-SECTION FISHING @ {wellboreState.fishDepthFt.toLocaleString()}&apos;
                </span>
                <span className="text-[#DDD5C7] hidden sm:inline">Click fish/tool in 3D to latch</span>
                <button
                  onClick={() => {
                    const res = evaluateFishingAttempt(
                      wellboreState.activeFishType,
                      wellboreState.selectedFishingTool
                    );
                    if (res.success) audioSynth.playSuccessChime();
                    else audioSynth.playWarningBeep();
                    setWellboreState((prev) => ({
                      ...prev,
                      fishStatus: res.success ? 'retrieved' : 'missed',
                      fishingFeedback: `${res.title}: ${res.explanation}`
                    }));
                  }}
                  className="px-2.5 py-1 rounded-lg font-bold bg-[#779A3E] hover:bg-[#688835] text-white"
                >
                  Run Tool &amp; Latch
                </button>
              </>
            )}
          </div>
        )}

      {/* Floating 3D Hotspot Inspection Card (Top Right) */}
      {activeHotspot && (
        <div className="absolute top-16 right-6 z-30 w-80 bg-[#243340]/95 border border-[#3B7EA1] rounded-xl p-4 shadow-2xl backdrop-blur">
          <div className="flex items-start justify-between gap-2 mb-2">
            <div>
              <span className="text-[10px] font-mono text-[#FDB515] uppercase tracking-wider block">
                {activeHotspot.calgemCode}
              </span>
              <h4 className="text-sm font-semibold font-serif text-white">{activeHotspot.title}</h4>
            </div>
            <button
              onClick={() => setActiveHotspot(null)}
              className="text-[#EBF1F5]/60 hover:text-white text-xs px-1.5 py-0.5 rounded hover:bg-[#1D2731]"
            >
              ✕
            </button>
          </div>
          <p className="text-xs text-[#EBF1F5]/90 mb-3 leading-relaxed">{activeHotspot.description}</p>
          <div className="bg-[#1D2731] p-2.5 rounded-lg border border-[#526370]/40 text-[11px] font-mono text-[#00B0DA]">
            <span className="text-[#DDD5C7] block text-[10px]">Mandatory Regulatory Spec:</span>
            {activeHotspot.specTolerance}
          </div>
        </div>
      )}
    </div>
  );
};
