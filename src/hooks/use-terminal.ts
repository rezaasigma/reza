"use client";

import { create } from 'zustand';
import { useEffect } from 'react';

interface TerminalState {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  toggleTerminal: () => void;
}

const useTerminalStore = create<TerminalState>((set) => ({
  isOpen: false,
  setIsOpen: (isOpen) => set({ isOpen }),
  toggleTerminal: () => set((state) => ({ isOpen: !state.isOpen })),
}));

export const useTerminal = () => {
    const { isOpen, setIsOpen, toggleTerminal } = useTerminalStore();

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.ctrlKey && e.key === '`') {
                e.preventDefault();
                toggleTerminal();
            }
            if (e.key === 'Escape' && isOpen) {
                e.preventDefault();
                setIsOpen(false);
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => {
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, [isOpen, setIsOpen, toggleTerminal]);

    return { isOpen, setIsOpen, toggleTerminal };
};
