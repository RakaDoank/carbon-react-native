import {
	useColorScheme,
} from "react-native"

import {
	ThemeContext,
} from "../../contexts"

import {
	ColorHelper,
} from "../../helpers"

import type {
	ThemeProviderProps,
} from "./theme-provider-props"

export function ThemeProvider({
	colorScheme: colorSchemeProp,
	children,
}: ThemeProviderProps): React.JSX.Element {

	const
		colorSchemeUse =
			useColorScheme(),

		colorScheme =
			colorSchemeProp ?? ColorHelper.getColorScheme(colorSchemeUse || "unspecified")

	return (
		<ThemeContext.Provider
			value={{
				colorScheme,
			}}
		>
			{ children }
		</ThemeContext.Provider>
	)

}
