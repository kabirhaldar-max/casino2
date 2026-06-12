import { useState, useEffect } from 'react';
import type { Bet } from './pages/Sports';

// Simple global state for Open Bets
let openBetsState: Bet[] = [];
const listeners: Set<() => void> = new Set();

export const addOpenBet = (bet: Bet) => {
  openBetsState = [...openBetsState, bet];
  listeners.forEach(listener => listener());
};

export const getOpenBets = () => openBetsState;

export const useOpenBets = () => {
  const [bets, setBets] = useState<Bet[]>(openBetsState);

  useEffect(() => {
    const listener = () => setBets(openBetsState);
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  }, []);

  return bets;
};
