import {
	Appearance,
	type ColorSchemeName,
} from "react-native"

import type * as ThemeType from "../../types/theme"

export function getColorScheme(
	appearanceColorScheme?: ColorSchemeName | "unspecified",
): ThemeType.ColorScheme {
	return mapScheme[ appearanceColorScheme || Appearance.getColorScheme() || "light" ]
}

const
	mapScheme: Record<Extract<ColorSchemeName | "unspecified", string>, ThemeType.ColorScheme> =
		{
			light: "gray_10",
			dark: "gray_100",
			unspecified: "gray_10",
		}
