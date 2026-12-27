import {
	useContext,
	useMemo,
} from "react"

import {
	StyleSheet,
} from "react-native"

import {
	BreakpointContext,
	ThemeContext,
} from "../contexts"

/**
 * To keep your React Component style prop reactive on color scheme and breakpoint change
 */
export function use<Styles extends Parameters<typeof StyleSheet["create"]>[0]>(
	styles?: Styles | Styles[],
) {
	const themeContext = useContext(ThemeContext)

	useContext(BreakpointContext)

	useMemo(() => {
		if(Array.isArray(styles)) {
			styles.forEach(style => {
				Object.defineProperty(style, "___colorScheme", {
					value: themeContext.colorScheme,
				})
			})
		}

		if(styles && typeof styles === "object") {
			Object.defineProperty(styles, "___colorScheme", {
				value: themeContext.colorScheme,
			})
		}
	}, [themeContext.colorScheme, styles])
}
