import {
	useContext,
} from "react"

import {
	StyleSheet,
} from "react-native"

import {
	Spacing,
} from "@audira/carbon-react-native-elements"

import {
	ThemeProvider,
	type ThemeProviderProps,
} from "../../../providers/theme"

import {
	Ghost,
	type GhostProps,
} from "../../button/ghost"

import {
	VariantContext,
} from "../_variant-context"

import type {
	NotificationColor,
} from "../notification-color"

export interface ButtonGhostProps extends GhostProps {
}

export function ButtonGhost({
	size = "small",
	style,
	...props
}: ButtonGhostProps) {

	const variantContext = useContext(VariantContext)

	return (
		<ThemeProvider colorScheme={ mapColorScheme[variantContext.color] }>
			<Ghost
				{ ...props }
				size={ size }
				style={ [
					baseStyle.buttonGhost,
					style,
				] }
			/>
		</ThemeProvider>
	)

}

const
	baseStyle =
		StyleSheet.create({
			buttonGhost: {
				marginTop: Spacing.spacing_03,
				paddingRight: Spacing.spacing_05,
			},
		}),

	mapColorScheme: Record<NotificationColor, ThemeProviderProps["colorScheme"]> =
		{
			low_contrast: "gray_10",
			high_contrast: "gray_100",
		}
