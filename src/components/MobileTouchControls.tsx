import React, { useState } from 'react';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp } from 'lucide-react';
import { VirtualControlState } from '../types/game';

interface MobileTouchControlsProps {
  virtualInputRef: React.MutableRefObject<VirtualControlState>;
}

export const MobileTouchControls: React.FC<MobileTouchControlsProps> = ({
  virtualInputRef,
}) => {
  const [crouchActive, setCrouchActive] = useState(false);

  const setDir = (fwd: number, right: number) => {
    virtualInputRef.current.fwd = fwd;
    virtualInputRef.current.right = right;
  };

  const clearDir = () => {
    virtualInputRef.current.fwd = 0;
    virtualInputRef.current.right = 0;
  };

  const toggleCrouch = () => {
    setCrouchActive((prev) => {
      const next = !prev;
      virtualInputRef.current.crouch = next;
      return next;
    });
  };

  const btnBase =
    'flex h-11 w-11 items-center justify-center rounded-xl bg-[#101522]/75 border border-white/15 text-slate-100 active:bg-amber-500 active:text-slate-950 touch-none select-none transition-colors';

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-[230px] lg:bottom-6 z-20 flex items-end justify-between px-4 sm:px-6">
      {/* Left: Minecraft-style D-Pad (W = samne, A = bame, S = piche, D = dane) */}
      <div className="pointer-events-auto grid grid-cols-3 gap-1.5 touch-none select-none">
        <div />
        <button
          type="button"
          aria-label="Move forward (W)"
          onPointerDown={() => setDir(1, 0)}
          onPointerUp={clearDir}
          onPointerCancel={clearDir}
          onPointerLeave={clearDir}
          className={btnBase}
        >
          <ArrowUp className="h-5 w-5" />
        </button>
        <div />

        <button
          type="button"
          aria-label="Move left (A)"
          onPointerDown={() => setDir(0, -1)}
          onPointerUp={clearDir}
          onPointerCancel={clearDir}
          onPointerLeave={clearDir}
          className={btnBase}
        >
          <ArrowLeft className="h-5 w-5" />
        </button>
        <button
          type="button"
          aria-label="Move backward (S)"
          onPointerDown={() => setDir(-1, 0)}
          onPointerUp={clearDir}
          onPointerCancel={clearDir}
          onPointerLeave={clearDir}
          className={btnBase}
        >
          <ArrowDown className="h-5 w-5" />
        </button>
        <button
          type="button"
          aria-label="Move right (D)"
          onPointerDown={() => setDir(0, 1)}
          onPointerUp={clearDir}
          onPointerCancel={clearDir}
          onPointerLeave={clearDir}
          className={btnBase}
        >
          <ArrowRight className="h-5 w-5" />
        </button>
      </div>

      {/* Right: Jump & Crouch buttons */}
      <div className="pointer-events-auto flex flex-col items-end gap-2 touch-none select-none">
        <button
          type="button"
          onPointerDown={() => {
            virtualInputRef.current.jump = true;
          }}
          onPointerUp={() => {
            virtualInputRef.current.jump = false;
          }}
          onPointerCancel={() => {
            virtualInputRef.current.jump = false;
          }}
          onPointerLeave={() => {
            virtualInputRef.current.jump = false;
          }}
          className="flex h-12 w-16 items-center justify-center rounded-xl bg-amber-500/85 active:bg-amber-400 border border-amber-300/40 text-xs font-bold text-slate-950 shadow-lg touch-none select-none"
        >
          JUMP
        </button>
        <button
          type="button"
          onClick={toggleCrouch}
          className={`flex h-10 w-16 items-center justify-center rounded-xl border text-[11px] font-semibold shadow-lg touch-none select-none transition-colors ${
            crouchActive
              ? 'bg-teal-400 border-teal-200 text-slate-950'
              : 'bg-[#101522]/80 border-white/15 text-slate-200'
          }`}
        >
          CROUCH
        </button>
      </div>
    </div>
  );
};
