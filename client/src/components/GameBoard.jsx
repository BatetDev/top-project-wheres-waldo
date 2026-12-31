import { useState } from 'react';

const MOCK_CHARACTERS = [
  { id: 1, name: 'Waldo' },
  { id: 2, name: 'Wizard' },
  { id: 3, name: 'Wilma' },
];

export function GameBoard() {
  // null = box hidden; { x, y } = board-local pixel offsets from the top-left
  const [target, setTarget] = useState(null);

  function handleBoardClick(e) {
    // Early return = click-away: any click while box is open dismisses it
    if (target) {
      setTarget(null);
      return;
    }
    // currentTarget, not target: a click on a child still counts as a board click
    const rect = e.currentTarget.getBoundingClientRect();
    setTarget({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  }

  function handleSelect(e, character) {
    // Stop bubbling so the board's onClick does not treat this as click-away
    e.stopPropagation();
    // Placeholder until M3/M4 replaces this with a POST to validate the guess
    console.log('Selected:', character.name, 'at', target);
    setTarget(null);
  }

  return (
    <div
      onClick={handleBoardClick}
      className='relative mx-auto w-full max-w-4xl aspect-[16/10] cursor-crosshair select-none overflow-hidden rounded border border-slate-400 bg-slate-200'
    >
      <span className='pointer-events-none flex h-full items-center justify-center text-sm text-slate-500'>
        Click anywhere to place targeting box
      </span>

      {target && (
        <div
          style={{ left: target.x, top: target.y }}
          className='absolute h-14 w-14 -translate-x-1/2 -translate-y-1/2 rounded-sm border-2 border-red-600 bg-red-500/15'
        />
      )}
    </div>
  );
}
