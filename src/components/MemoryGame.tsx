import React, { useState, useEffect } from 'react';
import { Code, Globe, ShoppingBag, Smartphone, Server, Shield, Wrench, RefreshCw } from 'lucide-react';

interface Card {
  id: number;
  icon: JSX.Element;
  isFlipped: boolean;
  isMatched: boolean;
}

const MemoryGame: React.FC = () => {
  const [cards, setCards] = useState<Card[]>([]);
  const [flippedCards, setFlippedCards] = useState<number[]>([]);
  const [matches, setMatches] = useState<number>(0);
  const [moves, setMoves] = useState<number>(0);
  const [gameStarted, setGameStarted] = useState<boolean>(false);
  const [gameCompleted, setGameCompleted] = useState<boolean>(false);
  const [bestScore, setBestScore] = useState<number | null>(null);

  const icons = [
    <Code size={32} />,
    <Globe size={32} />,
    <ShoppingBag size={32} />,
    <Smartphone size={32} />,
    <Server size={32} />,
    <Shield size={32} />,
    <Wrench size={32} />,
    <RefreshCw size={32} />
  ];

  const initializeGame = () => {
    const cardPairs = icons.map((icon, index) => [
      { id: index * 2, icon, isFlipped: false, isMatched: false },
      { id: index * 2 + 1, icon, isFlipped: false, isMatched: false }
    ]).flat();

    setCards(shuffleArray(cardPairs));
    setFlippedCards([]);
    setMatches(0);
    setMoves(0);
    setGameStarted(false);
    setGameCompleted(false);
  };

  const shuffleArray = (array: Card[]) => {
    const newArray = [...array];
    for (let i = newArray.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
    }
    return newArray;
  };

  useEffect(() => {
    initializeGame();
    const savedBestScore = localStorage.getItem('memoryGameBestScore');
    if (savedBestScore) {
      setBestScore(parseInt(savedBestScore));
    }
  }, []);

  const handleCardClick = (id: number) => {
    if (!gameStarted) setGameStarted(true);
    
    if (
      flippedCards.length === 2 || 
      flippedCards.includes(id) || 
      cards.find(card => card.id === id)?.isMatched
    ) {
      return;
    }

    const newFlippedCards = [...flippedCards, id];
    setFlippedCards(newFlippedCards);

    if (newFlippedCards.length === 2) {
      setMoves(prev => prev + 1);
      const [firstId, secondId] = newFlippedCards;
      const firstCard = cards.find(card => card.id === firstId);
      const secondCard = cards.find(card => card.id === secondId);

      if (firstCard?.icon.type === secondCard?.icon.type) {
        setCards(cards.map(card => 
          newFlippedCards.includes(card.id) 
            ? { ...card, isMatched: true } 
            : card
        ));
        setMatches(prev => {
          const newMatches = prev + 1;
          if (newMatches === icons.length) {
            setGameCompleted(true);
            if (!bestScore || moves + 1 < bestScore) {
              setBestScore(moves + 1);
              localStorage.setItem('memoryGameBestScore', (moves + 1).toString());
            }
          }
          return newMatches;
        });
        setFlippedCards([]);
      } else {
        setTimeout(() => setFlippedCards([]), 1000);
      }
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-xl p-8 max-w-4xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Memory Game</h2>
        <p className="text-gray-600">Pronađite parove ikona u što manje poteza!</p>
        
        <div className="flex justify-center gap-8 mt-4">
          <div className="text-center">
            <p className="text-sm text-gray-500">Potezi</p>
            <p className="text-2xl font-bold text-purple-600">{moves}</p>
          </div>
          <div className="text-center">
            <p className="text-sm text-gray-500">Parovi</p>
            <p className="text-2xl font-bold text-purple-600">{matches} / {icons.length}</p>
          </div>
          {bestScore && (
            <div className="text-center">
              <p className="text-sm text-gray-500">Najbolji Rezultat</p>
              <p className="text-2xl font-bold text-purple-600">{bestScore}</p>
            </div>
          )}
        </div>
      </div>

      <div className="grid grid-cols-4 gap-4">
        {cards.map(card => (
          <button
            key={card.id}
            onClick={() => handleCardClick(card.id)}
            className={`aspect-square rounded-xl transition-all duration-500 transform preserve-3d ${
              card.isFlipped || card.isMatched || flippedCards.includes(card.id)
                ? 'rotate-y-180'
                : ''
            }`}
            disabled={card.isMatched}
            aria-label={`Memorijska karta ${card.id + 1}${card.isMatched ? ' - pronađen par' : card.isFlipped || flippedCards.includes(card.id) ? ' - okrenuta' : ''}`}
          >
            <div className="relative w-full h-full">
              {/* Front of card */}
              <div 
                className={`absolute inset-0 flex items-center justify-center bg-purple-100 rounded-xl border-2 border-purple-200 transition-all duration-300 backface-hidden ${
                  !card.isMatched && 'hover:bg-purple-200 hover:border-purple-300'
                }`}
              >
                <div className="text-2xl font-bold text-purple-600">?</div>
              </div>

              {/* Back of card */}
              <div 
                className={`absolute inset-0 flex items-center justify-center bg-white rounded-xl border-2 rotate-y-180 backface-hidden ${
                  card.isMatched ? 'border-green-300 bg-green-50' : 'border-purple-300'
                }`}
              >
                <div className={card.isMatched ? 'text-green-600' : 'text-purple-600'}>
                  {card.icon}
                </div>
              </div>
            </div>
          </button>
        ))}
      </div>

      {gameCompleted && (
        <div className="text-center mt-8">
          <h3 className="text-xl font-bold text-green-600 mb-2">Čestitamo!</h3>
          <p className="text-gray-600 mb-4">
            Završili ste igru u {moves} poteza{bestScore === moves ? ' - Novi rekord!' : '!'}
          </p>
          <button
            onClick={initializeGame}
            className="px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-all duration-300"
            aria-label="Igraj memorijsku igru ponovno"
          >
            Igraj Ponovno
          </button>
        </div>
      )}

      {!gameCompleted && gameStarted && (
        <div className="text-center mt-8">
          <button
            onClick={initializeGame}
            className="px-6 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-all duration-300"
            aria-label="Započni memorijsku igru ispočetka"
          >
            Započni Ispočetka
          </button>
        </div>
      )}
    </div>
  );
};

export default MemoryGame;