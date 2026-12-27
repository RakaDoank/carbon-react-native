import {
	createContext,
} from "react"

import {
	getColorScheme,
} from "../../helpers/color/get-color-scheme"

import type {
	ThemeType,
} from "../../types"

export interface ThemeContext {
	colorScheme: ThemeType.ColorScheme,
}

export const ThemeContext =
	createContext<ThemeContext>({
		colorScheme: getColorScheme(),
	})
