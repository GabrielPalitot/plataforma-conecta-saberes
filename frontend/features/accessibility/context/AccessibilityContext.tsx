'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

type ThemeMode = 'light' | 'dark';
type FontSizeLevel = 'small' | 'medium' | 'large';

interface AccessibilityContextType {
    mode: ThemeMode;
    toggleMode: () => void;
    fontSizeLevel: FontSizeLevel;
    setFontSizeLevel: (level: FontSizeLevel) => void;
    // Adicionamos isso para saber se já carregou do disco
    isInitialized: boolean;
}

const AccessibilityContext = createContext<AccessibilityContextType | undefined>(undefined);

export function AccessibilityProvider({ children }: { children: ReactNode }) {
    const [mode, setMode] = useState<ThemeMode>('light');
    const [fontSizeLevel, setFontSizeLevel] = useState<FontSizeLevel>('medium');
    const [isInitialized, setIsInitialized] = useState(false);

    useEffect(() => {
        const savedMode = localStorage.getItem('themeMode') as ThemeMode;
        const savedFontSize = localStorage.getItem('fontSizeLevel') as FontSizeLevel;

        if (savedMode) setMode(savedMode);
        if (savedFontSize) setFontSizeLevel(savedFontSize);

        setIsInitialized(true);
    }, []);

    const toggleMode = () => {
        const newMode = mode === 'light' ? 'dark' : 'light';
        setMode(newMode);
        localStorage.setItem('themeMode', newMode);
    };

    const handleSetFontSize = (level: FontSizeLevel) => {
        setFontSizeLevel(level);
        localStorage.setItem('fontSizeLevel', level);
    };


    return (
        <AccessibilityContext.Provider
            value={{
                mode,
                toggleMode,
                fontSizeLevel,
                setFontSizeLevel: handleSetFontSize,
                isInitialized
            }}
        >
            {children}
        </AccessibilityContext.Provider>
    );
}

export const useAccessibility = () => {
    const context = useContext(AccessibilityContext);
    if (!context) throw new Error('useAccessibility must be used within AccessibilityProvider');
    return context;
};