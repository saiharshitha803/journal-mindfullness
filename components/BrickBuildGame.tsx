import React, { useState, useCallback, useRef } from 'react';

const GRID_ROWS = 20;
const GRID_COLS = 30;
const CELL_SIZE = 20; // Size in pixels for the saved image

// Tailwind classes for the UI
const UI_COLORS = [
    'bg-red-200',
    'bg-orange-200',
    'bg-yellow-200',
    'bg-green-200',
    'bg-teal-200',
    'bg-blue-200',
    'bg-indigo-200',
    'bg-purple-200',
    'bg-pink-200',
    'bg-slate-300',
];

// Corresponding hex values for drawing on the canvas
const CANVAS_COLOR_MAP: { [key: string]: string } = {
    'bg-red-200': '#fecaca',
    'bg-orange-200': '#fed7aa',
    'bg-yellow-200': '#fef08a',
    'bg-green-200': '#bbf7d0',
    'bg-teal-200': '#99f6e4',
    'bg-blue-200': '#bfdbfe',
    'bg-indigo-200': '#c7d2fe',
    'bg-purple-200': '#e9d5ff',
    'bg-pink-200': '#fbcfe8',
    'bg-slate-300': '#cbd5e1',
};

const createEmptyGrid = () => Array.from({ length: GRID_ROWS }, () => Array(GRID_COLS).fill(null));

const BrickBuildGame: React.FC = () => {
    const [grid, setGrid] = useState<Array<Array<string | null>>>(createEmptyGrid);
    const [selectedColor, setSelectedColor] = useState<string>(UI_COLORS[0]);
    const [savedImage, setSavedImage] = useState<string | null>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);

    const handleCellClick = useCallback((row: number, col: number) => {
        setGrid(prevGrid => {
            const newGrid = prevGrid.map(r => [...r]);
            newGrid[row][col] = newGrid[row][col] === selectedColor ? null : selectedColor;
            return newGrid;
        });
    }, [selectedColor]);

    const handleSave = useCallback(() => {
        const canvas = canvasRef.current;
        const ctx = canvas?.getContext('2d');

        if (!canvas || !ctx) return;
        
        canvas.width = GRID_COLS * CELL_SIZE;
        canvas.height = GRID_ROWS * CELL_SIZE;

        // Draw background for empty cells
        ctx.fillStyle = '#f1f5f9'; // slate-100
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        // Draw the bricks from the grid state
        grid.forEach((row, rowIndex) => {
            row.forEach((colorClass, colIndex) => {
                if (colorClass && CANVAS_COLOR_MAP[colorClass]) {
                    ctx.fillStyle = CANVAS_COLOR_MAP[colorClass];
                    ctx.fillRect(
                        colIndex * CELL_SIZE,
                        rowIndex * CELL_SIZE,
                        CELL_SIZE,
                        CELL_SIZE
                    );
                    // Add a subtle border to each brick for definition
                    ctx.strokeStyle = 'rgba(0,0,0,0.1)';
                    ctx.lineWidth = 1;
                    ctx.strokeRect(
                        colIndex * CELL_SIZE,
                        rowIndex * CELL_SIZE,
                        CELL_SIZE,
                        CELL_SIZE
                    );
                }
            });
        });

        const imageDataUrl = canvas.toDataURL('image/png');
        setSavedImage(imageDataUrl);

        // Trigger the download
        const link = document.createElement('a');
        link.download = `brick-creation-${new Date().toISOString().split('T')[0]}.png`;
        link.href = imageDataUrl;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }, [grid]);
    
    return (
        <div className="p-6 bg-white dark:bg-slate-800 rounded-xl shadow-md border border-slate-200 dark:border-slate-700">
            {/* Hidden canvas used for generating the downloadable image */}
            <canvas ref={canvasRef} style={{ display: 'none' }} />

            <h3 className="text-xl font-bold mb-2">Brick Builder</h3>
            <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">Click to place or remove bricks. Let your creativity flow and build something wonderful.</p>
            
            <div className="flex flex-col lg:flex-row gap-6 items-start">
                <div 
                    className="grid border border-slate-300 dark:border-slate-600 w-full"
                    style={{
                        gridTemplateColumns: `repeat(${GRID_COLS}, 1fr)`,
                        aspectRatio: `${GRID_COLS} / ${GRID_ROWS}`
                    }}
                >
                    {grid.map((row, rowIndex) => 
                        row.map((color, colIndex) => (
                            <div
                                key={`${rowIndex}-${colIndex}`}
                                onClick={() => handleCellClick(rowIndex, colIndex)}
                                className={`aspect-square cursor-pointer transition-colors ${color || 'bg-slate-100 dark:bg-slate-700/50 hover:bg-slate-200 dark:hover:bg-slate-600/50'}`}
                            />
                        ))
                    )}
                </div>

                <div className="flex flex-col items-center gap-4 w-full lg:w-auto">
                     <div className="grid grid-cols-5 lg:grid-cols-2 gap-2">
                        {UI_COLORS.map(color => (
                            <button
                                key={color}
                                onClick={() => setSelectedColor(color)}
                                className={`w-8 h-8 rounded-full cursor-pointer transition-transform duration-150 ${color} ${selectedColor === color ? 'ring-2 ring-offset-2 ring-primary-500 dark:ring-offset-slate-800' : 'hover:scale-110'}`}
                                aria-label={`Select color ${color.replace('bg-', '').replace('-200', '')}`}
                            />
                        ))}
                    </div>
                     <div className="flex flex-col gap-2 w-full lg:w-auto">
                         <button
                            onClick={handleSave}
                            className="w-full px-4 py-2 bg-primary-600 text-white font-semibold rounded-lg shadow hover:bg-primary-700 transition"
                        >
                            Save Image
                        </button>
                    </div>
                </div>
            </div>

            {savedImage && (
                <div className="mt-8 pt-6 border-t border-slate-200 dark:border-slate-700">
                    <h3 className="text-xl font-bold mb-4 text-center">Your Art</h3>
                    <div className="flex justify-center">
                        <img 
                            src={savedImage} 
                            alt="Your saved brick build creation" 
                            className="rounded-lg shadow-lg border-4 border-white dark:border-slate-600 max-w-full h-auto"
                            style={{ imageRendering: 'pixelated' }}
                        />
                    </div>
                </div>
            )}
        </div>
    );
};

export default BrickBuildGame;