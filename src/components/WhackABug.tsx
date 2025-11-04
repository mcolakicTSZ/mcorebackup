import React, { useState, useEffect, useRef } from 'react';
import { Bug, Zap } from 'lucide-react';

interface Hole {
  id: number;
  hasBug: boolean;
  isWhacked: boolean;
}

const WhackABug: React.FC = () => {
  const [holes, setHoles] = useState<Hole[]>(Array(9).fill(null).map((_, i) => ({
    id: i,
    hasBug: false,
    isWhacked: false
  })));
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);
  const [isPlaying, setIsPlaying] = useState(false);
  const [highScore, setHighScore] = useState<number>(
    parseInt(localStorage.getItem('whackABugHighScore') || '0')
  );
  const gameInterval = useRef<NodeJS.Timeout | null>(null);
  const bugInterval = useRef<NodeJS.Timeout | null>(null);

  const startGame = () => {
    setScore(0);
    setTimeLeft(30);
    setIsPlaying(true);
    setHoles(holes.map(hole => ({ ...hole, hasBug: false, isWhacked: false })));

    if (gameInterval.current) clearInterval(gameInterval.current);
    if (bugInterval.current) clearInterval(bugInterval.current);

    gameInterval.current = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          endGame();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    bugInterval.current = setInterval(showRandomBug, 800);
  };

  const endGame = () => {
    setIsPlaying(false);
    if (gameInterval.current) clearInterval(gameInterval.current);
    if (bugInterval.current) clearInterval(bugInterval.current);

    if (score > highScore) {
      setHighScore(score);
      localStorage.setItem('whackABugHighScore', score.toString());
    }
  };

  const showRandomBug = () => {
    setHoles(prevHoles => {
      const newHoles = [...prevHoles].map(hole => ({ ...hole, hasBug: false }));
      const emptyHoles = newHoles.filter(hole => !hole.isWhacked);
      if (emptyHoles.length) {
        const randomHole = emptyHoles[Math.floor(Math.random() * emptyHoles.length)];
        newHoles[randomHole.id].hasBug = true;
      }
      return newHoles;
    });
  };

  const whackBug = (holeId: number) => {
    if (!isPlaying) return;

    setHoles(prevHoles => {
      const newHoles = [...prevHoles];
      if (newHoles[holeId].hasBug && !newHoles[holeId].isWhacked) {
        newHoles[holeId].isWhacked = true;
        newHoles[holeId].hasBug = false;
        setScore(prev => prev + 1);
      }
      return newHoles;
    });
  };

  useEffect(() => {
    return () => {
      if (gameInterval.current) clearInterval(gameInterval.current);
      if (bugInterval.current) clearInterval(bugInterval.current);
    };
  }, []);

  return (
    <div className="bg-white rounded-xl shadow-xl p-8 max-w-4xl mx-auto">
      <div className="text-center mb-8">
        <div className="flex justify-center gap-8 mb-6">
          <div className="text-center">
            <p className="text-sm text-gray-500">Score</p>
            <p className="text-2xl font-bold text-purple-600">{score}</p>
          </div>
          <div className="text-center">
            <p className="text-sm text-gray-500">Time Left</p>
            <p className="text-2xl font-bold text-purple-600">{timeLeft}s</p>
          </div>
          <div className="text-center">
            <p className="text-sm text-gray-500">High Score</p>
            <p className="text-2xl font-bold text-purple-600">{highScore}</p>
          </div>
        </div>

        {!isPlaying && (
          <button
            onClick={startGame}
            className="px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-all duration-300 transform hover:-translate-y-1"
          >
            {score > 0 ? 'Play Again' : 'Start Game'}
          </button>
        )}
      </div>

      <div className="grid grid-cols-3 gap-4">
        {holes.map(hole => (
          <button
            key={hole.id}
            onClick={() => whackBug(hole.id)}
            disabled={!isPlaying || hole.isWhacked}
            className={`aspect-square rounded-xl transition-all duration-300 transform ${
              hole.hasBug ? 'bg-red-100 hover:bg-red-200' : 'bg-gray-100'
            } ${hole.isWhacked ? 'bg-green-100' : ''} relative overflow-hidden`}
          >
            {hole.hasBug && (
              <div className="absolute inset-0 flex items-center justify-center animate-bounce">
                <Bug className="text-red-500\" size={32} />
              </div>
            )}
            {hole.isWhacked && (
              <div className="absolute inset-0 flex items-center justify-center">
                <Zap className="text-green-500" size={32} />
              </div>
            )}
          </button>
        ))}
      </div>

      {!isPlaying && score > 0 && (
        <div className="text-center mt-8">
          <h3 className="text-xl font-bold text-gray-900 mb-2">Game Over!</h3>
          <p className="text-gray-600">
            You caught {score} bugs!
            {score === highScore && score > 0 && ' - New High Score! 🎉'}
          </p>
        </div>
      )}
    </div>
  );
};

export default WhackABug;