import React, { useState, useCallback, useEffect } from 'react';
import type { User } from '../types';
import Logo from './Logo';

interface AuthProps {
    onAuthSuccess: (user: User) => void;
    initialView?: 'login' | 'register';
    onBack?: () => void;
}

const Auth: React.FC<AuthProps> = ({ onAuthSuccess, initialView = 'login', onBack }) => {
    const [isLoginView, setIsLoginView] = useState(true);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [username, setUsername] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    useEffect(() => {
        setIsLoginView(initialView === 'login');
    }, [initialView]);

    const validatePassword = (pass: string) => {
        if (pass.length < 8) {
            return 'Password must be at least 8 characters long.';
        }
        return '';
    };

    const handleRegister = useCallback((e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setSuccess('');

        if (!username || !email || !password || !confirmPassword) {
            setError('All fields are required.');
            return;
        }

        const passwordError = validatePassword(password);
        if (passwordError) {
            setError(passwordError);
            return;
        }

        if (password !== confirmPassword) {
            setError('Passwords do not match.');
            return;
        }
        
        try {
            const storedUsers = JSON.parse(localStorage.getItem('mindfulUsers') || '[]');
            const existingUser = storedUsers.find((u: User) => u.email === email);

            if (existingUser) {
                setError('A user with this email already exists.');
                return;
            }

            // In a real app, the password should be securely hashed before storing.
            const newUser = { username, email, password }; 
            
            storedUsers.push(newUser);
            localStorage.setItem('mindfulUsers', JSON.stringify(storedUsers));

            setIsLoginView(true);
            setSuccess('Registration successful! Please log in.');
            setUsername('');
            setPassword('');
            setConfirmPassword('');

        } catch (err) {
            setError('Failed to register. Please try again.');
            console.error(err);
        }

    }, [username, email, password, confirmPassword]);

    const handleLogin = useCallback((e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setSuccess('');

        if (!email || !password) {
            setError('Email and password are required.');
            return;
        }
        
        try {
            const storedUsers = JSON.parse(localStorage.getItem('mindfulUsers') || '[]');
            const user = storedUsers.find((u: any) => u.email === email);

            if (user && user.password === password) {
                 // In a real app, you would compare the hashed password.
                onAuthSuccess({ username: user.username, email: user.email });
            } else {
                setError('Invalid email or password.');
            }
        } catch (err) {
            setError('Failed to log in. Please try again.');
            console.error(err);
        }

    }, [email, password, onAuthSuccess]);

    const toggleView = () => {
        setIsLoginView(!isLoginView);
        setError('');
        setSuccess('');
        setEmail('');
        setPassword('');
        setUsername('');
        setConfirmPassword('');
    };

    return (
        <div className="w-full max-w-md p-8 space-y-6 bg-white dark:bg-slate-800 rounded-2xl shadow-xl border border-slate-200 dark:border-slate-700 animate-fade-in">
            <div className="text-center">
                 <button onClick={onBack} className="flex justify-center items-center gap-2 mb-4 mx-auto group" aria-label="Go back to homepage">
                    <Logo className="h-8 w-8 text-primary-600 dark:text-primary-400 group-hover:scale-110 transition-transform" />
                    <h1 className="text-2xl font-bold text-slate-800 dark:text-slate-100">Mindful Journal</h1>
                </button>
                <h2 className="text-2xl font-bold font-serif text-slate-700 dark:text-slate-200">
                    {isLoginView ? 'Welcome Back' : 'Create Your Account'}
                </h2>
                <p className="text-slate-500 dark:text-slate-400 mt-2">
                    {isLoginView ? 'Sign in to continue your journey.' : 'Start your journey to mindfulness today.'}
                </p>
            </div>
            <form className="space-y-4" onSubmit={isLoginView ? handleLogin : handleRegister}>
                 {!isLoginView && (
                    <input
                        type="text"
                        placeholder="Username"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        className="w-full px-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-800 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition"
                        required
                    />
                 )}
                <input
                    type="email"
                    placeholder="Email Address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-800 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition"
                    required
                />
                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full px-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-800 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition"
                    required
                />
                 {!isLoginView && (
                    <input
                        type="password"
                        placeholder="Confirm Password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        className="w-full px-4 py-2 border border-slate-300 dark:border-slate-600 rounded-lg bg-white dark:bg-slate-800 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition"
                        required
                    />
                 )}

                {error && <p className="text-red-500 text-sm text-center">{error}</p>}
                {success && <p className="text-green-500 text-sm text-center">{success}</p>}

                <button
                    type="submit"
                    className="w-full py-3 bg-primary-600 text-white font-bold rounded-lg shadow-lg hover:bg-primary-700 transition-all duration-200 transform hover:-translate-y-0.5"
                >
                    {isLoginView ? 'Login' : 'Create Account'}
                </button>
            </form>
            <div className="text-center">
                <button onClick={toggleView} className="text-sm text-primary-600 dark:text-primary-400 hover:underline">
                    {isLoginView ? "Don't have an account? Sign Up" : 'Already have an account? Login'}
                </button>
            </div>
        </div>
    );
};

export default Auth;