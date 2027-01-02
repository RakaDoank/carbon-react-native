import {
	useContext,
} from "react"

import {
	View,
	type TextStyle,
	type ViewStyle,
} from "react-native"

import {
	Color,
} from "@audira/carbon-react-native-elements"

import * as CarbonStyleSheet from "../../carbon-style-sheet"

import {
	ThemeContext,
} from "../../contexts"

import {
	BaseColor as ButtonBaseColor,
	type BaseColorState,
} from "../button/base-color"

import type {
	UIShellHeaderNavItemProps,
} from "./ui-shell-header-nav-item-props"

export function Item({
	selected,
	nodes,
	style,
	...props
}: UIShellHeaderNavItemProps) {

	const themeContext = useContext(ThemeContext)

	CarbonStyleSheet.use([colorStateStyle, carbonStyleSheet])

	return (
		<ButtonBaseColor
			{ ...props }
			nodes={{
				...nodes,
				prepend: selected ? (
					<View
						role="none"
						style={ [
							CarbonStyleSheet.g.absolute,
							carbonStyleSheet.activeNode,
						] }
					/>
				) : undefined,
			}}
			size="large_productive"
			android_rippleEffectColor={ androidRippleEffectColor[themeContext.colorScheme] }
			colorStateStyle={{
				background: {
					default: colorStateStyle.background_default,
					disabled: colorStateStyle.background_disabled,
					focused: colorStateStyle.background_focused,
					hovered: colorStateStyle.background_hovered,
					pressed: colorStateStyle.background_pressed,
				},
				text: {
					default: colorStateStyle.text_default,
					disabled: colorStateStyle.text_disabled,
					focused: colorStateStyle.text_default,
					hovered: colorStateStyle.text_hovered,
					pressed: colorStateStyle.text_pressed,
				},
				icon: iconStateColor[themeContext.colorScheme],
			}}
			style={ [
				CarbonStyleSheet.g.pe_05,
				style,
			] }
		/>
	)

}

const
	colorStateStyle =
		CarbonStyleSheet.create<Record<
			| `background_${BaseColorState}`
			| `text_${Exclude<BaseColorState, "focused">}`,
			ViewStyle | TextStyle
		>>({
			background_default: {
				backgroundColor: "transparent",
			},
			background_disabled: {
				backgroundColor: CarbonStyleSheet.color.button_disabled,
			},
			background_focused: {
				backgroundColor: "transparent",
			},
			background_hovered: {
				backgroundColor: CarbonStyleSheet.color.background_hover,
			},
			background_pressed: {
				backgroundColor: CarbonStyleSheet.color.background_active,
			},
			text_default: {
				color: CarbonStyleSheet.color.text_secondary,
			},
			text_disabled: {
				color: CarbonStyleSheet.color.text_disabled,
			},
			text_hovered: {
				color: CarbonStyleSheet.color.text_primary,
			},
			text_pressed: {
				color: CarbonStyleSheet.color.text_primary,
			},
		}),

	iconStateColor: Record<ThemeContext["colorScheme"], Record<BaseColorState, string>> =
		{
			gray_10: {
				default: Color.Token.gray_10.icon_secondary,
				focused: Color.Token.gray_10.icon_secondary,
				hovered: Color.Token.gray_10.icon_primary,
				pressed: Color.Token.gray_10.icon_primary,
				disabled: Color.Token.gray_10.icon_disabled,
			},
			gray_100: {
				default: Color.Token.gray_100.icon_secondary,
				focused: Color.Token.gray_100.icon_secondary,
				hovered: Color.Token.gray_100.icon_primary,
				pressed: Color.Token.gray_100.icon_primary,
				disabled: Color.Token.gray_100.icon_disabled,
			},
		},

	androidRippleEffectColor: Record<ThemeContext["colorScheme"], string> =
		{
			gray_10: Color.Token.gray_10.button_tertiary_active,
			gray_100: Color.Token.gray_100.button_tertiary_active,
		},

	carbonStyleSheet =
		CarbonStyleSheet.create({
			activeNode: {
				bottom: 0,
				left: 0,
				right: 0,
				height: 3,
				backgroundColor: CarbonStyleSheet.color.border_interactive,
			},
		})
