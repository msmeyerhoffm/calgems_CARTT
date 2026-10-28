/**
 * App.tsx — WellControl AR Training Simulator (WCART) Master Coordinator
 * Built in accordance with WebXR cross-platform standards.
 */

import React, { useState } from 'react';
import { LessonProvider, useLesson } from './context/LessonContext';
import { Header } from './components/Header';
import { ThreeCanvas } from './components/ThreeCanvas';
import { ControlDock } from './components/ControlDock';
import { ParticipantBanner } from './components/ParticipantBanner';
import { QAQCChecklistModal } from './components/QAQCChecklistModal';
import { LessonAuthoringModal } from './components/LessonAuthoringModal';
import { PrototypeGalleryModal } from './components/PrototypeGalleryModal';
import { ToolboxDrawer } from './components/ToolboxDrawer';
import { ClassroomSessionModal } from './components/ClassroomSessionModal';
import { MobileQRModal } from './components/MobileQRModal';

const AppContent: React.FC = () => {
  const [galleryOpen, setGalleryOpen] = useState<boolean>(false);
  const [toolboxOpen, setToolboxOpen] = useState<boolean>(false);
  const [authoringOpen, setAuthoringOpen] = useState<boolean>(false);
  const [sessionModalOpen, setSessionModalOpen] = useState<boolean>(false);

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-[#1D2731] font-sans text-[#EBF1F5]">
      {/* Top Bar adhering to 3-zone contract */}
      <Header
        onOpenAuthoring={() => setAuthoringOpen(true)}
        onOpenToolbox={() => setToolboxOpen(true)}
        onOpenGallery={() => setGalleryOpen(true)}
        onOpenSessionModal={() => setSessionModalOpen(true)}
      />

      {/* Main 3D / AR / VR Canvas Viewport */}
      <main className="absolute inset-0 pt-14 pb-0 w-full h-full">
        <ThreeCanvas />
      </main>

      {/* Trainee Mode Floating Banner & Attendee Persona Selector */}
      <ParticipantBanner
        onOpenSessionModal={() => setSessionModalOpen(true)}
      />

      {/* Ergonomic Collapsible Bottom Control Dock */}
      <ControlDock
        onOpenGallery={() => setGalleryOpen(true)}
        onOpenToolbox={() => setToolboxOpen(true)}
        onOpenAuthoring={() => setAuthoringOpen(true)}
      />

      {/* Modals & Overlays */}
      <QAQCChecklistModal />

      <ClassroomSessionModal
        isOpen={sessionModalOpen}
        onClose={() => setSessionModalOpen(false)}
      />

      <LessonAuthoringModal
        isOpen={authoringOpen}
        onClose={() => setAuthoringOpen(false)}
      />

      <PrototypeGalleryModal
        isOpen={galleryOpen}
        onClose={() => setGalleryOpen(false)}
      />

      <ToolboxDrawer
        isOpen={toolboxOpen}
        onClose={() => setToolboxOpen(false)}
      />

      <MobileQRModal />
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
