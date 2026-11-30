/**
 * ParticipantBanner.tsx
 * Renders ONLY when an active instructor broadcast message is sent to the class.
 * Zero permanent floating overlays or chips obstructing the visual stage.
 */

import React from 'react';
import { useLesson } from '../context/LessonContext';
import { Radio, X } from 'lucide-react';

interface Props {
  onOpenSessionModal: () => void;
  forceMinimized?: boolean;
}

export const ParticipantBanner: React.FC<Props> = () => {
  const { session, broadcastMessageToClass } = useLesson();

  if (!session.broadcastMessage) {
    return null;
  }

  return (
    <div className="absolute top-[110px] left-1/2 -translate-x-1/2 z-30 max-w-lg w-full px-3 pointer-events-none select-none">
      <div className="pointer-events-auto bg-[#BB2031]/95 border border-[#ED4E33] px-3.5 py-2 rounded-xl shadow-2xl flex items-start justify-between gap-2 text-xs text-white">
        <div className="flex items-start gap-2">
          <Radio className="w-4 h-4 text-[#FDB515] shrink-0 mt-0.5" />
          <div>
            <span className="text-[10px] font-mono text-[#FDB515] font-bold block uppercase">
              Instructor Broadcast
            </span>
            <p className="text-[11px] leading-snug">{session.broadcastMessage}</p>
          </div>
        </div>
        <button
          onClick={() => broadcastMessageToClass('')}
          className="text-white/75 hover:text-white p-0.5"
          title="Dismiss broadcast"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
