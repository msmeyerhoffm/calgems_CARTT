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
import { useLesson } from '../context/LessonContext';
import { createBOPStackModel, BOPMeshReferences } from './models/BOPStackModel';
import { createBOPNippleUpModel, BOPNippleUpMeshReferences } from './models/BOPNippleUpModel';
import { createKoomeySkidModel, KoomeyMeshReferences } from './models/KoomeySkidModel';
import { createWellAbandonmentModel, WellboreMeshReferences } from './models/WellAbandonmentModel';
import { audioSynth } from '../utils/audioSynth';
import { Eye, Video, Glasses, Sparkles, Move3d, Compass } from 'lucide-react';

export const ThreeCanvas: React.FC = () => {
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
    nippleUpState,
    koomeyState,
    wellboreState,
    activeLesson,
    activeHotspot,
    setActiveHotspot
  } = useLesson();

  // Three.js instances in ref to persist across React re-renders
  const sceneRef = useRef<THREE.Scene | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const modelHolderRef = useRef<THREE.Group | null>(null);
  const bopRef = useRef<BOPMeshReferences | null>(null);
  const nippleUpRef = useRef<BOPNippleUpMeshReferences | null>(null);
  const koomeyRef = useRef<KoomeyMeshReferences | null>(null);
  const wellboreRef = useRef<WellboreMeshReferences | null>(null);
  const gridHelperRef = useRef<THREE.GridHelper | null>(null);
  const vrRigEnvironmentRef = useRef<THREE.Group | null>(null);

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

    // Renderer (WebXR enabled)
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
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

    // Studio Lighting Rig
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.65);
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
    let sphericalTheta = 0;
    let sphericalPhi = Math.PI / 3;
    let sphericalRadius = 9.5;

    const updateCameraFromSpherical = () => {
      sphericalPhi = Math.max(0.1, Math.min(Math.PI / 2 - 0.02, sphericalPhi));
      sphericalRadius = Math.max(2.5, Math.min(22, sphericalRadius));
      camera.position.x = sphericalRadius * Math.sin(sphericalPhi) * Math.sin(sphericalTheta);
      camera.position.y = Math.max(0.5, sphericalRadius * Math.cos(sphericalPhi) + 3.0);
      camera.position.z = sphericalRadius * Math.sin(sphericalPhi) * Math.cos(sphericalTheta);
      camera.lookAt(0, 3.2, 0);
    };
    updateCameraFromSpherical();

    const onMouseDown = (e: MouseEvent) => {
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
      sphericalRadius += e.deltaY * 0.008;
      updateCameraFromSpherical();
    };

    // Touch controls for mobile tablets
    let touchStartX = 0;
    let touchStartY = 0;
    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length === 1) {
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
      }
    };
    const onTouchMove = (e: TouchEvent) => {
      if (e.touches.length === 1) {
        const deltaX = e.touches[0].clientX - touchStartX;
        const deltaY = e.touches[0].clientY - touchStartY;
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
        sphericalTheta -= deltaX * 0.01;
        sphericalPhi -= deltaY * 0.01;
        updateCameraFromSpherical();
      }
    };

    // Raycasting for 3D Hotspot Selection
    const raycaster = new THREE.Raycaster();
    const mouseCoord = new THREE.Vector2();

    const onClick = (e: MouseEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      mouseCoord.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      mouseCoord.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      raycaster.setFromCamera(mouseCoord, camera);
      const intersects = raycaster.intersectObjects(modelHolder.children, true);

      if (intersects.length > 0) {
        let obj: THREE.Object3D | null = intersects[0].object;
        while (obj && !obj.userData?.partId && obj !== modelHolder) {
          obj = obj.parent;
        }

        if (obj && obj.userData?.partId) {
          const matchedHotspot = activeLesson.hotspots.find((h) => h.partId === obj!.userData.partId);
          if (matchedHotspot) {
            audioSynth.playSwitchClick();
            setActiveHotspot(matchedHotspot);
          }
        }
      }
    };

    const domEl = renderer.domElement;
    domEl.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);
    domEl.addEventListener('wheel', onWheel, { passive: false });
    domEl.addEventListener('touchstart', onTouchStart, { passive: true });
    domEl.addEventListener('touchmove', onTouchMove, { passive: true });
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

    // Render Animation Loop
    let animFrameId: number;
    const animate = () => {
      if (bopRef.current) {
        // Slight rotation in studio mode if idle
        // modelHolder.rotation.y += 0.001;
      }
      renderer.render(scene, camera);
      animFrameId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      cancelAnimationFrame(animFrameId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
      domEl.removeEventListener('mousedown', onMouseDown);
      domEl.removeEventListener('wheel', onWheel);
      domEl.removeEventListener('touchstart', onTouchStart);
      domEl.removeEventListener('touchmove', onTouchMove);
      domEl.removeEventListener('click', onClick);

      if (container.contains(domEl)) {
        container.removeChild(domEl);
      }
      renderer.dispose();
      bopRef.current?.dispose();
      nippleUpRef.current?.dispose();
      koomeyRef.current?.dispose();
      wellboreRef.current?.dispose();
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
      holder.add(wellbore.rootGroup);
      holder.position.set(0, 0, 0);
      wellbore.updateKinematics(wellboreState);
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
          <div className="w-64 h-64 border-2 border-dashed border-[#00B0DA]/60 rounded-full animate-pulse flex items-center justify-center">
            <div className="w-16 h-16 border border-[#FDB515] rounded-full flex items-center justify-center text-[10px] text-[#FDB515] font-mono">
              WELL AR
            </div>
          </div>
          {/* AR Scale Slider Floating Pill */}
          <div className="absolute bottom-28 left-6 pointer-events-auto bg-[#1D2731]/90 backdrop-blur border border-[#526370]/50 px-3 py-2 rounded-lg text-xs flex items-center gap-2">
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

      {/* Spatial Mode Selector Pill Floating at Top Center */}
      <div className="absolute top-4 left-1/2 -translate-x-1/2 z-30 flex items-center gap-1 p-1 bg-[#1D2731]/90 border border-[#526370]/60 rounded-xl shadow-2xl backdrop-blur">
        <button
          onClick={() => {
            audioSynth.playSwitchClick();
            setSpatialMode('studio');
          }}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
            spatialMode === 'studio'
              ? 'bg-[#3B7EA1] text-white shadow-sm'
              : 'text-[#EBF1F5]/80 hover:text-white hover:bg-[#243340]'
          }`}
        >
          <Move3d className="w-3.5 h-3.5" />
          <span>3D Studio</span>
        </button>

        <button
          onClick={() => {
            audioSynth.playSwitchClick();
            setSpatialMode('camera-ar');
          }}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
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
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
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
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
            spatialMode === 'webxr-vr'
              ? 'bg-[#FDB515] text-slate-900 font-semibold shadow-sm'
              : 'text-[#EBF1F5]/80 hover:text-white hover:bg-[#243340]'
          }`}
        >
          <Glasses className="w-3.5 h-3.5" />
          <span>VR Rig Floor</span>
        </button>

        {/* Mobile Gyroscope Look Toggle */}
        <button
          onClick={toggleGyroLook}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
            gyroActive
              ? 'bg-[#779A3E] text-white shadow-sm'
              : 'text-[#EBF1F5]/80 hover:text-white hover:bg-[#243340]'
          }`}
          title="Tilt phone to look around equipment in 360 degrees"
        >
          <Compass className="w-3.5 h-3.5 text-[#FDB515]" />
          <span>{gyroActive ? 'Gyro: ON' : 'Gyro Look'}</span>
        </button>
      </div>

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
