import type { ThemeProviderStateType } from '@/types/types';
import { createContext } from 'react';

// Theme context
const initialState: ThemeProviderStateType = {
	theme: 'system',
	setTheme: () => null,
};

export const ThemeContext = createContext<ThemeProviderStateType>(initialState);
