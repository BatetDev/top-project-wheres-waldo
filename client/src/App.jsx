import { GameBoard } from './components/GameBoard.jsx';

export default function App() {
  return (
    <main className='min-h-screen bg-slate-50 px-4 py-8 text-slate-900'>
      <h1 className='mb-6 text-center text-2xl font-semibold tracking-tight'>
        Where&apos;s Waldo
      </h1>
      <GameBoard />
    </main>
  );
}
