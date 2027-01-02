import {
	useContext,
} from "react"

import type {
	TextStyle,
	ViewStyle,
} from "react-native"

import {
	Color,
} from "@audira/carbon-react-native-elements"

import * as CarbonStyleSheet from "../../../carbon-style-sheet"

import {
	ThemeContext,
} from "../../../contexts"

import {
	BaseColor,
	type BaseColorProps,
	type BaseColorState,
} from "../base-color"

import type {
	TertiaryDangerProps,
} from "./tertiary-danger-props"

export function TertiaryDanger(props: TertiaryDangerProps) {

	const
		themeContext =
			useContext(ThemeContext)

	CarbonStyleSheet.use([backgroundStyleSheet, textStyleSheet])

	return (
		<BaseColor
			{ ...props }
			android_rippleEffectColor={ mapAndroidRippleEffectColor[themeContext.colorScheme] }
			colorStateStyle={{
				background: {
					default: backgroundStyleSheet.default,
					focused: backgroundStyleSheet.focused,
					hovered: backgroundStyleSheet.hovered,
					pressed: backgroundStyleSheet.pressed,
					disabled: backgroundStyleSheet.disabled,
				},
				text: {
					default: textStyleSheet.default,
					focused: textStyleSheet.focused,
					hovered: textStyleSheet.hovered,
					pressed: textStyleSheet.pressed,
					disabled: textStyleSheet.disabled,
				},
				icon: mapIconColor[themeContext.colorScheme],
			}}
		/>
	)

}

const
	backgroundStyleSheet =
		CarbonStyleSheet.create<
			Record<keyof BaseColorProps["colorStateStyle"]["background"], ViewStyle>
		>({
			default: {
				backgroundColor: "transparent",
				outlineColor: CarbonStyleSheet.color.button_danger_secondary,
				outlineWidth: 1,
				outlineOffset: -1,
			},
			focused: {
				backgroundColor: CarbonStyleSheet.color.button_danger_primary,
				outlineColor: CarbonStyleSheet.color.focus,
			},
			hovered: {
				backgroundColor: CarbonStyleSheet.color.button_danger_hover,
				outlineColor: CarbonStyleSheet.color.button_danger_hover,
			},
			pressed: {
				backgroundColor: CarbonStyleSheet.color.button_danger_active,
				outlineColor: CarbonStyleSheet.color.focus,
			},
			disabled: {
				backgroundColor: "transparent",
				outlineColor: CarbonStyleSheet.color.button_disabled,
				outlineWidth: 1,
				outlineOffset: -1,
			},
		}),

	textStyleSheet =
		CarbonStyleSheet.create<
			Record<keyof BaseColorProps["colorStateStyle"]["text"], TextStyle>
		>({
			default: {
				color: CarbonStyleSheet.color.button_danger_secondary,
			},
			focused: {
				color: CarbonStyleSheet.color.text_on_color,
			},
			hovered: {
				color: CarbonStyleSheet.color.text_on_color,
			},
			pressed: {
				color: CarbonStyleSheet.color.text_on_color,
			},
			disabled: {
				color: CarbonStyleSheet.color.text_disabled,
			},
		}),

	mapIconColor: Record<ThemeContext["colorScheme"], Record<BaseColorState, string>> =
		{
			gray_10: {
				default: Color.Token.gray_10.button_danger_secondary,
				focused: Color.Token.gray_10.button_danger_secondary,
				hovered: Color.Token.gray_10.icon_on_color,
				pressed: Color.Token.gray_10.icon_on_color,
				disabled: Color.Token.gray_10.icon_disabled,
			},
			gray_100: {
				default: Color.Token.gray_100.button_danger_secondary,
				focused: Color.Token.gray_100.button_danger_secondary,
				hovered: Color.Token.gray_100.icon_on_color,
				pressed: Color.Token.gray_100.icon_on_color,
				disabled: Color.Token.gray_100.icon_disabled,
			},
		},

	mapAndroidRippleEffectColor: Record<ThemeContext["colorScheme"], string> =
		{
			gray_10: Color.Token.gray_10.button_danger_active,
			gray_100: Color.Token.gray_100.button_danger_active,
		}
