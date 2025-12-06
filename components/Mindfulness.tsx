import React, { useState, useEffect, useCallback } from 'react';
import { getMeditationScript } from '../services/geminiService';
import FocusBallGame from './FocusBallGame';
import BrickBuildGame from './BrickBuildGame';

const BreathingExercise: React.FC = () => {
    const [text, setText] = useState('Get Ready...');
    const [animationClass, setAnimationClass] = useState('');

    useEffect(() => {
        const cycle = () => {
            setText('Breathe In...');
            setAnimationClass('scale-150');
            setTimeout(() => {
                setText('Hold');
                setTimeout(() => {
                    setText('Breathe Out...');
                    setAnimationClass('scale-100');
                }, 4000); // Hold duration
            }, 4000); // Inhale duration
        };

        const interval = setInterval(cycle, 10000); // Total cycle duration
        cycle(); // Initial start

        return () => clearInterval(interval);
    }, []);

    return (
        <div className="flex flex-col items-center justify-center h-80 bg-primary-100 dark:bg-primary-950/50 rounded-2xl p-6 text-center">
            <div className={`w-48 h-48 bg-primary-300 dark:bg-primary-800 rounded-full flex items-center justify-center transition-transform duration-[4000ms] ease-in-out ${animationClass}`}>
                <div className="w-36 h-36 bg-primary-400 dark:bg-primary-700 rounded-full flex items-center justify-center">
                   <p className="text-white text-xl font-bold">{text}</p>
                </div>
            </div>
        </div>
    );
};


const Meditation: React.FC = () => {
    const [script, setScript] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const fetchScript = useCallback(async () => {
        setIsLoading(true);
        const newScript = await getMeditationScript();
        setScript(newScript);
        setIsLoading(false);
    }, []);
    
    useEffect(() => {
        fetchScript();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    return (
        <div className="p-6 bg-white dark:bg-slate-800 rounded-xl shadow-md space-y-4 border border-slate-200 dark:border-slate-700">
            <div className="flex justify-between items-center">
                <h3 className="text-xl font-bold">Guided Meditation</h3>
                <button
                    onClick={fetchScript}
                    disabled={isLoading}
                    className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-700 transition disabled:opacity-50"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className={`h-5 w-5 ${isLoading ? 'animate-spin' : ''}`} viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M4 2a1 1 0 011 1v2.101a7.002 7.002 0 0111.898 2.166l-1.581-1.581a1 1 0 10-1.414 1.414l3.963 3.963a1 1 0 001.414 0l3.963-3.963a1 1 0 10-1.414-1.414l-1.581 1.581A9.002 9.002 0 005.999 5H5a1 1 0 01-1-1V2a1 1 0 011-1zm12 14a1 1 0 01-1 1v-2.101a7.002 7.002 0 01-11.898-2.166l1.581 1.581a1 1 0 101.414-1.414l-3.963-3.963a1 1 0 00-1.414 0l-3.963 3.963a1 1 0 101.414 1.414l1.581-1.581A9.002 9.002 0 0014.001 15H15a1 1 0 011 1z" clipRule="evenodd" /></svg>
                </button>
            </div>
            {isLoading && !script ? (
                <p className="text-slate-500">Generating your meditation script...</p>
            ) : (
                <p className="whitespace-pre-wrap font-serif leading-relaxed text-slate-700 dark:text-slate-300">{script}</p>
            )}
        </div>
    );
};

type Exercise = 'menu' | 'focus-ball' | 'brick-build' | 'breathing' | 'meditation';

const ExerciseCard: React.FC<{ title: string, description: string, icon: string, onClick: () => void }> = ({ title, description, icon, onClick }) => (
    <button
        onClick={onClick}
        className="group text-center p-6 bg-white dark:bg-slate-800 rounded-xl shadow-md hover:shadow-lg border border-slate-200 dark:border-slate-700 transition-all duration-300 transform hover:-translate-y-1"
    >
        <div className="text-5xl mb-4">{icon}</div>
        <h3 className="text-xl font-bold font-serif mb-2">{title}</h3>
        <p className="text-slate-600 dark:text-slate-400 text-sm">{description}</p>
    </button>
);


const Mindfulness: React.FC = () => {
    const [activeExercise, setActiveExercise] = useState<Exercise>('menu');

    const exercises: Record<Exclude<Exercise, 'menu'>, { title: string; component: React.ReactElement }> = {
        'focus-ball': { 
            title: 'Focus Ball Game',
            component: <FocusBallGame /> 
        },
        'brick-build': { 
            title: 'Brick Builder', 
            component: <BrickBuildGame /> 
        },
        'breathing': { 
            title: 'Box Breathing', 
            component: <div className="p-6 bg-white dark:bg-slate-800 rounded-xl shadow-md border border-slate-200 dark:border-slate-700"><BreathingExercise /></div>
        },
        'meditation': { 
            title: 'Guided Meditation', 
            component: <Meditation /> 
        },
    };

    const renderContent = () => {
        if (activeExercise === 'menu') {
            return (
                 <div className="p-6 bg-slate-100/50 dark:bg-slate-800/50 rounded-2xl">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <ExerciseCard 
                            title="Focus Ball Game"
                            description="Improve your concentration by keeping your cursor on the moving ball."
                            icon="🎯"
                            onClick={() => setActiveExercise('focus-ball')}
                        />
                        <ExerciseCard 
                            title="Brick Builder"
                            description="Unwind and express creativity with a digital canvas and colorful bricks."
                            icon="🧱"
                            onClick={() => setActiveExercise('brick-build')}
                        />
                        <ExerciseCard 
                            title="Box Breathing"
                            description="Calm your nervous system with this simple, powerful breathing technique."
                            icon="😮‍💨"
                            onClick={() => setActiveExercise('breathing')}
                        />
                        <ExerciseCard 
                            title="Guided Meditation"
                            description="Follow a short script to find your center and calm your mind."
                            icon="🧘"
                            onClick={() => setActiveExercise('meditation')}
                        />
                    </div>
                </div>
            );
        }
        
        return exercises[activeExercise].component;
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between min-h-[40px]">
                <h2 className="text-3xl font-bold font-serif text-slate-800 dark:text-slate-100">
                    {activeExercise === 'menu' ? 'Mindfulness Exercises' : exercises[activeExercise].title}
                </h2>
                {activeExercise !== 'menu' && (
                     <button
                        onClick={() => setActiveExercise('menu')}
                        className="px-4 py-2 bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-slate-200 font-semibold rounded-lg shadow hover:bg-slate-300 dark:hover:bg-slate-600 transition flex items-center gap-2"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
                        All Exercises
                    </button>
                )}
            </div>
            
            {renderContent()}

        </div>
    );
};

export default Mindfulness;
