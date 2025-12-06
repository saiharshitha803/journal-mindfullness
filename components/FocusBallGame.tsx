import React, { useState, useEffect, useRef, useCallback } from 'react';
import { getMotivationalQuote } from '../services/geminiService';

const GAME_DURATION = 20; // seconds
const BALL_SIZE = 60; // px

const COLORS = [
    'bg-red-500', 'bg-blue-500', 'bg-green-500', 'bg-purple-500', 'bg-yellow-500', 'bg-pink-500', 'bg-indigo-500'
];

const FocusBallGame: React.FC = () => {
    const [gameState, setGameState] = useState<'idle' | 'playing' | 'finished'>('idle');
    const [timeLeft, setTimeLeft] = useState(GAME_DURATION);
    const [focusTime, setFocusTime] = useState(0);
    const [ballPosition, setBallPosition] = useState({ top: '50%', left: '50%' });
    const [isFocused, setIsFocused] = useState(false);
    const [quote, setQuote] = useState('');
    const [isLoadingQuote, setIsLoadingQuote] = useState(false);
    const [currentColor, setCurrentColor] = useState(COLORS[0]);

    const gameAreaRef = useRef<HTMLDivElement>(null);
    const moveIntervalRef = useRef<number | null>(null);

    const fetchQuote = useCallback(async () => {
        setIsLoadingQuote(true);
        const newQuote = await getMotivationalQuote('good');
        setQuote(newQuote);
        setIsLoadingQuote(false);
    }, []);

    const moveBall = useCallback(() => {
        if (!gameAreaRef.current) return;
        const gameArea = gameAreaRef.current.getBoundingClientRect();
        const newTop = Math.random() * (gameArea.height - BALL_SIZE);
        const newLeft = Math.random() * (gameArea.width - BALL_SIZE);
        setBallPosition({ top: `${newTop}px`, left: `${newLeft}px` });
    }, []);

    const startGame = useCallback(() => {
        setGameState('playing');
        setTimeLeft(GAME_DURATION);
        setFocusTime(0);
        setQuote('');
        setIsFocused(false);
        
        setTimeout(moveBall, 100);
        
        moveIntervalRef.current = window.setInterval(moveBall, 1500);

    }, [moveBall]);

    const resetGame = useCallback(() => {
        if (moveIntervalRef.current) clearInterval(moveIntervalRef.current);
        
        let newColorIndex = Math.floor(Math.random() * COLORS.length);
        while (COLORS[newColorIndex] === currentColor) {
            newColorIndex = Math.floor(Math.random() * COLORS.length);
        }
        setCurrentColor(COLORS[newColorIndex]);
        startGame();
    }, [startGame, currentColor]);
    
    // Game Timer Effect
    useEffect(() => {
        if (gameState !== 'playing') return;

        if (timeLeft <= 0) {
            setGameState('finished');
            if (moveIntervalRef.current) clearInterval(moveIntervalRef.current);
            moveIntervalRef.current = null;
            fetchQuote();
            return;
        }

        const timerInterval = window.setInterval(() => {
            setTimeLeft(prev => prev - 1);
        }, 1000);

        return () => clearInterval(timerInterval);
    }, [gameState, timeLeft, fetchQuote]);
    
    // Focus Timer Effect
    useEffect(() => {
        if (gameState !== 'playing' || !isFocused) return;
        
        const focusInterval = window.setInterval(() => {
            // Cap focus time at game duration
            setFocusTime(prev => Math.min(GAME_DURATION, prev + 0.1));
        }, 100);

        return () => clearInterval(focusInterval);
    }, [gameState, isFocused]);
    
    // Cleanup on unmount
    useEffect(() => {
        return () => {
            if (moveIntervalRef.current) clearInterval(moveIntervalRef.current);
        };
    }, []);
    
    const focusPercentage = Math.round((focusTime / GAME_DURATION) * 100);

    return (
        <div className="p-6 bg-white dark:bg-slate-800 rounded-xl shadow-md border border-slate-200 dark:border-slate-700">
            <h3 className="text-xl font-bold mb-4">Focus Ball Game</h3>
            <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">Keep your mouse cursor on the moving ball for as long as you can. The game will last for {GAME_DURATION} seconds.</p>
            <div
                ref={gameAreaRef}
                className="relative w-full h-80 bg-slate-100 dark:bg-slate-900 rounded-lg overflow-hidden flex items-center justify-center text-center transition-colors duration-500"
            >
                {gameState === 'idle' && (
                    <button onClick={startGame} className="px-6 py-3 bg-primary-600 text-white font-bold rounded-lg shadow-lg hover:bg-primary-700 transition">
                        Start Game
                    </button>
                )}
                {gameState === 'playing' && (
                    <>
                        <div className="absolute top-2 right-4 text-lg font-bold text-slate-700 dark:text-slate-300">Time Left: {timeLeft}s</div>
                        <div
                            onMouseEnter={() => setIsFocused(true)}
                            onMouseLeave={() => setIsFocused(false)}
                            className={`absolute rounded-full transition-all duration-1000 ease-in-out cursor-pointer ${currentColor}`}
                            style={{
                                width: `${BALL_SIZE}px`,
                                height: `${BALL_SIZE}px`,
                                top: ballPosition.top,
                                left: ballPosition.left,
                                transform: 'translate(-50%, -50%)',
                            }}
                        />
                    </>
                )}
                {gameState === 'finished' && (
                    <div className="p-4">
                        <h4 className="text-2xl font-bold font-serif">Game Over!</h4>
                        <p className="mt-2 text-lg">You maintained focus for {focusPercentage}% of the time.</p>
                        <div className="mt-4 text-slate-600 dark:text-slate-400 italic min-h-[4rem] flex items-center justify-center">
                           {isLoadingQuote ? (
                               <p>Fetching an inspiring quote for you...</p>
                           ) : (
                               <p>"{quote}"</p>
                           )}
                        </div>
                        <button onClick={resetGame} className={`mt-6 px-6 py-3 text-white font-bold rounded-lg shadow-lg hover:opacity-90 transition ${currentColor}`}>
                            Try Again
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default FocusBallGame;