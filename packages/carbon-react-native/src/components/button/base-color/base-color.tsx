import {
	useCallback,
	useContext,
	useState,
} from "react"

import {
	Platform,
	StyleSheet,
	View,
	type StyleProp,
	type TextStyle,
	type ViewStyle,
} from "react-native"

import {
	Color,
} from "@audira/carbon-react-native-elements"

import {
	GlobalConfigContext,
} from "../../../_internal/contexts"

import * as CarbonStyleSheet from "../../../carbon-style-sheet"

import {
	ThemeContext,
} from "../../../contexts"

import {
	type ThemeType,
} from "../../../types"

import {
	Base,
	type BaseProps,
} from "../base"

import type {
	BaseColorProps,
} from "./base-color-props"

import type {
	BaseColorState,
} from "./base-color-state"

export function BaseColor({
	disabled,
	style,
	textProps,
	android_rippleEffectColor,
	colorStateStyle,
	Icon,
	iconProps,
	iconAltProps,
	iconNode,
	InlineLoading,
	inlineLoadingProps,
	nodes,
	onBlur,
	onFocus,
	onHoverIn,
	onHoverOut,
	onPressIn,
	onPressOut,
	android_ripple,
	innerFocusBox = true,
	...props
}: BaseColorProps) {

	const
		globalConfigContext =
			useContext(GlobalConfigContext),

		themeContext =
			useContext(ThemeContext)

	const
		[state, setState] =
			useState({
				focused: false,
				hovered: false,
				pressed: false,
			})
	// Can't continue from this var.
	// eslint-plugin-react-hooks will complains

	const
		blurHandler: NonNullable<BaseProps["onBlur"]> =
			useCallback(event => {
				onBlur?.(event)
				setState(state_ => ({
					...state_,
					focused: false,
				}))
			}, [
				onBlur,
			]),

		focusHandler: NonNullable<BaseProps["onFocus"]> =
			useCallback(event => {
				onFocus?.(event)
				setState(state_ => ({
					...state_,
					focused: true,
				}))
			}, [
				onFocus,
			]),

		hoverInHandler: NonNullable<BaseProps["onHoverIn"]> =
			useCallback(event => {
				onHoverIn?.(event)
				setState(state_ => ({
					...state_,
					hovered: true,
				}))
			}, [
				onHoverIn,
			]),

		hoverOutHandler: NonNullable<BaseProps["onHoverIn"]> =
			useCallback(event => {
				onHoverOut?.(event)
				setState(state_ => ({
					...state_,
					hovered: false,
				}))
			}, [
				onHoverOut,
			]),

		pressInHandler: NonNullable<BaseProps["onPressIn"]> =
			useCallback(event => {
				onPressIn?.(event)
				setState(state_ => ({
					...state_,
					pressed: true,
				}))
			}, [
				onPressIn,
			]),

		pressOutHandler: NonNullable<BaseProps["onPressOut"]> =
			useCallback(event => {
				onPressOut?.(event)
				setState(state_ => ({
					...state_,
					pressed: false,
				}))
			}, [
				onPressOut,
			]),

		stateStyle =
			getStateStyle(
				colorStateStyle,
				{
					...state,
					disabled: !!disabled,
				},
				android_ripple
					? true
					: android_ripple === null ? false : globalConfigContext.android_buttonRippleEffect,
			)

	return (
		<Base
			{ ...props }
			android_ripple={ android_ripple ?? globalConfigContext.android_buttonRippleEffect ? {
				// color: colorStateStyle.background.pressed.backgroundColor,
				color: android_rippleEffectColor,
			} : undefined }
			disabled={ disabled }
			onBlur={ blurHandler }
			onFocus={ focusHandler }
			onHoverIn={ hoverInHandler }
			onHoverOut={ hoverOutHandler }
			onPressIn={ pressInHandler }
			onPressOut={ pressOutHandler }
			textProps={{
				...textProps,
				style: [stateStyle.text, textProps?.style],
			}}
			Icon={ !iconNode ? Icon : undefined }
			iconProps={{
				...iconProps,
				fill: iconProps?.fill ?? stateStyle.icon,
			}}
			iconAltProps={{
				...iconProps,
				fill: iconAltProps?.fill ?? stateStyle.icon,
			}}
			iconNode={
				iconNode
					? (...params) => iconNode(stateStyle.icon, ...params)
					: undefined
			}
			InlineLoading={ InlineLoading }
			inlineLoadingProps={ inlineLoadingProps }
			nodes={{
				...nodes,
				prepend: innerFocusBox
					? (<>
						<View
							role="none"
							style={ [
								CarbonStyleSheet.g.absolute,
								styleSheet.innerFocusBox,
								state.focused
									? mapInnerFocusBoxActiveStyle[themeContext.colorScheme]
									: null,
							] }
						/>

						{ nodes?.prepend }
					</>)
					: nodes?.prepend,
			}}
			style={ [
				styleSheet.outlineFocus,
				!InlineLoading || inlineLoadingProps?.state === "inactive"
					? stateStyle.background
					: styleSheet.withInlineLoading,
				style,
			] }
		/>
	)

}

const
	styleSheet =
		StyleSheet.create({
			withInlineLoading: {
				borderColor: "transparent",
			},
			innerFocusBox: {
				top: 2,
				right: 2,
				bottom: 2,
				left: 2,
				borderWidth: 1,
				borderStyle: "solid",
				borderColor: "transparent",
			},
			innerFocusBoxActive_GRAY_10: {
				borderColor: Color.Token.gray_10.focus_inset,
			},
			innerFocusBoxActive_GRAY_100: {
				borderColor: Color.Token.gray_100.focus_inset,
			},
			outlineFocus: {
				outlineWidth: 2,
				outlineOffset: -2,
				outlineColor: "transparent",
				outlineStyle: "solid",
			},
		}),

	mapInnerFocusBoxActiveStyle: Record<ThemeType.ColorScheme, typeof styleSheet["innerFocusBoxActive_GRAY_10"]> =
		{
			gray_10: styleSheet.innerFocusBoxActive_GRAY_10,
			gray_100: styleSheet.innerFocusBoxActive_GRAY_100,
		}

function getStateStyle(
	colorStateStyle: BaseColorProps["colorStateStyle"],
	states: Record<Exclude<BaseColorState, "default">, boolean>,
	androidRipple?: boolean,
): {
	background: StyleProp<ViewStyle>,
	text: StyleProp<TextStyle>,
	icon: string
} {

	if(!states.hovered && !states.pressed && !states.disabled && !states.focused) {
		return {
			background: colorStateStyle.background.default,
			text: colorStateStyle.text.default,
			icon: colorStateStyle.icon.default,
		}
	}

	if(states.disabled) {
		return {
			background: colorStateStyle.background.disabled,
			text: colorStateStyle.text.disabled,
			icon: colorStateStyle.icon.disabled,
		}
	}

	if(states.pressed) {
		return {
			background: androidRipple && Platform.OS == "android"
				? colorStateStyle.background.default
				: colorStateStyle.background.pressed,
			text: colorStateStyle.text.pressed,
			icon: colorStateStyle.icon.pressed,
		}
	}

	// if(states.focused) {
	// 	return {
	// 		background: colorStateStyle.background.focused,
	// 		text: colorStateStyle.text.focused,
	// 		icon: colorStateStyle.icon.focused,
	// 	}
	// }

	// return {
	// 	background: colorStateStyle.background.hovered,
	// 	text: colorStateStyle.text.hovered,
	// 	icon: colorStateStyle.icon.hovered,
	// }

	// focused and hovered styles are merged for mimicking Web behaviour,
	// but for icon, hovered takes precedence over the focused

	return {
		background: [
			states.focused ? colorStateStyle.background.focused : undefined,
			states.hovered ? colorStateStyle.background.hovered : undefined,
		],
		text: [
			states.focused ? colorStateStyle.text.focused : undefined,
			states.hovered ? colorStateStyle.text.hovered : undefined,
		],
		icon: states.hovered
			? colorStateStyle.icon.hovered
			: states.focused
				? colorStateStyle.icon.focused
				: colorStateStyle.icon.default,
	}

}
