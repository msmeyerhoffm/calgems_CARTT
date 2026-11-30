/**
 * App.tsx — CalGEM AR Training Tool (CARTT) Master Coordinator
 * Defaults to Photorealistic Live Visual Mode (Underground Cutaway + Photorealistic Tools & Equipment)
 * with instant 1-click switching to 3D Orbit / WebRTC Camera AR / VR Rig Floor and global Minimize All UI.
 */

import React, { useState, useEffect } from 'react';
import { LessonProvider, useLesson } from './context/LessonContext';
import { Header } from './components/Header';
import { ThreeCanvas } from './components/ThreeCanvas';
import { PhotorealisticWellCutaway } from './components/PhotorealisticWellCutaway';
import { PhotorealisticEquipmentStage } from './components/PhotorealisticEquipmentStage';
import { ControlDock } from './components/ControlDock';
import { ParticipantBanner } from './components/ParticipantBanner';
import { QAQCChecklistModal } from './components/QAQCChecklistModal';
import { LessonAuthoringModal } from './components/LessonAuthoringModal';
import { ModuleDrawer } from './components/ModuleDrawer';
import { ToolboxDrawer } from './components/ToolboxDrawer';
import { ClassroomSessionModal } from './components/ClassroomSessionModal';
import { MobileQRModal } from './components/MobileQRModal';
import { PresentationModal } from './components/PresentationModal';
import { TrainerShortcutModal } from './components/TrainerShortcutModal';
import { ShareWorkModal } from './components/ShareWorkModal';
import { ParticipantWaitingRoom } from './components/ParticipantWaitingRoom';
import { SiteRestorationModal, RestorationModalMode } from './components/SiteRestorationModal';

const AppContent: React.FC = () => {
  const {
    shareWorkModalOpen,
    setShareWorkModalOpen,
    userRole,
    isRoomLive,
    sessionExistsInDb,
    sessionSyncReady,
    activeVisualApp,
    spatialMode,
    setSpatialMode
  } = useLesson();

  const [moduleDrawerOpen, setModuleDrawerOpen] = useState<boolean>(false);
  const [toolboxOpen, setToolboxOpen] = useState<boolean>(false);
  const [authoringOpen, setAuthoringOpen] = useState<boolean>(false);
  const [sessionModalOpen, setSessionModalOpen] = useState<boolean>(false);
  const [presentationOpen, setPresentationOpen] = useState<boolean>(false);
  const [shortcutModalOpen, setShortcutModalOpen] = useState<boolean>(false);
  const [viewRenderer, setViewRenderer] = useState<'photorealistic' | '3d_ar'>('photorealistic');
  const [uiMinimized, setUiMinimized] = useState<boolean>(false);
  const [restorationModalState, setRestorationModalState] = useState<{
    open: boolean;
    mode: RestorationModalMode;
  }>({ open: false, mode: 'compare' });

  // Automatically switch to 3D/AR renderer if user explicitly enters Camera AR or WebXR VR
  useEffect(() => {
    if (spatialMode === 'camera-ar' || spatialMode === 'webxr-ar' || spatialMode === 'webxr-vr') {
      setViewRenderer('3d_ar');
    }
  }, [spatialMode]);

  // Close any trainer-only overlays immediately if role transitions to trainee
  useEffect(() => {
    if (userRole === 'trainee') {
      setModuleDrawerOpen(false);
      setToolboxOpen(false);
      setAuthoringOpen(false);
      setSessionModalOpen(false);
      setPresentationOpen(false);
      setShortcutModalOpen(false);
      setShareWorkModalOpen(false);
    }
  }, [userRole, setShareWorkModalOpen]);

  const handleEnterLivePhoneAR = () => {
    setSpatialMode('camera-ar');
    setViewRenderer('3d_ar');
  };

  // Trainees can ONLY access the tool when connected to an existing trainer session that is currently LIVE
  const showWaitingRoom =
    userRole === 'trainee' && (!sessionSyncReady || !sessionExistsInDb || !isRoomLive);

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-[#1D2731] font-sans text-[#EBF1F5]">
      {/* Top Bar adhering to 3-zone contract */}
      <Header
        onOpenAuthoring={() => setAuthoringOpen(true)}
        onOpenToolbox={() => setToolboxOpen(true)}
        onOpenModuleDrawer={() => setModuleDrawerOpen(true)}
        onOpenSessionModal={() => setSessionModalOpen(true)}
        onOpenPresentation={() => setPresentationOpen(true)}
        onOpenShortcutModal={() => setShortcutModalOpen(true)}
        onEnterLivePhoneAR={handleEnterLivePhoneAR}
        showWaitingRoom={showWaitingRoom}
      />

      {/* Main Viewport: Waiting Room OR Photorealistic Live Visual / 3D-AR Canvas */}
      {showWaitingRoom ? (
        <main className="absolute inset-0 pt-14 pb-0 w-full h-full">
          <ParticipantWaitingRoom onOpenSessionModal={() => setSessionModalOpen(true)} />
        </main>
      ) : (
        <>
          <main className="absolute inset-0 pt-14 pb-0 w-full h-full">
            {viewRenderer === 'photorealistic' ? (
              activeVisualApp === 'wellbore' ? (
                <PhotorealisticWellCutaway
                  uiMinimized={uiMinimized}
                  onToggleUiMinimized={() => setUiMinimized((v) => !v)}
                  onSwitchTo3DAR={() => setViewRenderer('3d_ar')}
                  onEnterLivePhoneAR={handleEnterLivePhoneAR}
                />
              ) : (
                <PhotorealisticEquipmentStage
                  uiMinimized={uiMinimized}
                  onToggleUiMinimized={() => setUiMinimized((v) => !v)}
                  onSwitchTo3DAR={() => setViewRenderer('3d_ar')}
                  onEnterLivePhoneAR={handleEnterLivePhoneAR}
                />
              )
            ) : (
              <ThreeCanvas
                uiMinimized={uiMinimized}
                onToggleUiMinimized={() => setUiMinimized((v) => !v)}
                onSwitchToPhotorealistic={() => {
                  setSpatialMode('studio');
                  setViewRenderer('photorealistic');
                }}
              />
            )}
          </main>

          {/* Collapsible / Minimizable Trainer & Participant Console Banner */}
          <ParticipantBanner
            onOpenSessionModal={() => setSessionModalOpen(true)}
            forceMinimized={uiMinimized}
          />

          {/* Ergonomic Scrollable & Collapsible Bottom Control Dock */}
          <ControlDock
            forceCollapsed={uiMinimized}
            onRestoreFromMinimized={() => setUiMinimized(false)}
            onOpenModuleDrawer={() => setModuleDrawerOpen(true)}
            onOpenToolbox={() => setToolboxOpen(true)}
            onOpenAuthoring={() => setAuthoringOpen(true)}
            onOpenShortcutModal={() => setShortcutModalOpen(true)}
            onSwitchTo3DAR={() => setViewRenderer('3d_ar')}
            onOpenRestorationModal={(mode = 'compare') =>
              setRestorationModalState({ open: true, mode })
            }
          />
        </>
      )}

      {/* Modals & Overlays */}
      <QAQCChecklistModal />

      {userRole === 'trainer' && (
        <>
          <ClassroomSessionModal
            isOpen={sessionModalOpen}
            onClose={() => setSessionModalOpen(false)}
          />

          <LessonAuthoringModal
            isOpen={authoringOpen}
            onClose={() => setAuthoringOpen(false)}
          />

          <ModuleDrawer
            isOpen={moduleDrawerOpen}
            onClose={() => setModuleDrawerOpen(false)}
            onOpenRestorationModal={(mode = 'compare') =>
              setRestorationModalState({ open: true, mode })
            }
          />

          <ToolboxDrawer
            isOpen={toolboxOpen}
            onClose={() => setToolboxOpen(false)}
          />

          <PresentationModal
            isOpen={presentationOpen}
            onClose={() => setPresentationOpen(false)}
            onOpenShortcuts={() => setShortcutModalOpen(true)}
          />

          <TrainerShortcutModal
            isOpen={shortcutModalOpen}
            onClose={() => setShortcutModalOpen(false)}
          />

          <MobileQRModal />

          <ShareWorkModal
            isOpen={shareWorkModalOpen}
            onClose={() => setShareWorkModalOpen(false)}
          />
        </>
      )}

      <SiteRestorationModal
        isOpen={restorationModalState.open}
        initialMode={restorationModalState.mode}
        onClose={() => setRestorationModalState((prev) => ({ ...prev, open: false }))}
      />
    </div>
  );
};

export default function App() {
  return (
    <LessonProvider>
      <AppContent />
    </LessonProvider>
  );
}
