'use client';

import { useContext } from 'react';
import { CafeDataContext } from '@/contexts/cafe-data-context';

export function useCafeData() {
  const context = useContext(CafeDataContext);
  if (!context) {
    throw new Error('useCafeData must be used within CafeDataProvider');
  }
  return context;
}
