import {
	forwardRef,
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
	BaseColorRef,
} from "./base-color-ref"

import type {
	BaseColorState,
} from "./base-color-state"

export const BaseColor = forwardRef<BaseColorRef, BaseColorProps>(
	function BaseColor(
		{
			disabled,
			style,
			textProps,
			android_rippleEffectColor,
			colorStateStyle,
			Icon,
			iconProps,
			iconNode,
			InlineLoading,
			inlineLoadingProps,
			onBlur,
			onFocus,
			onHoverIn,
			onHoverOut,
			onPressIn,
			onPressOut,
			android_ripple,
			...props
		},
		ref,
	) {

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
				ref={ ref }
				android_ripple={ android_ripple ?? globalConfigContext.android_buttonRippleEffect ? {
					// color: colorStateStyle.background.pressed.backgroundColor,
					color: android_rippleEffectColor,
				} : undefined }
				backgroundNode={
					<View
						style={ [
							styleSheet.innerFocusBox,
							state.focused
								? mapInnerFocusBoxActiveStyle[themeContext.colorScheme]
								: null,
						] }
					/>
				}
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
				iconNode={
					iconNode
						? (...params) => iconNode(stateStyle.icon, ...params)
						: undefined
				}
				InlineLoading={ InlineLoading }
				inlineLoadingProps={ inlineLoadingProps }
				style={ [
					!InlineLoading || inlineLoadingProps?.state === "inactive"
						? stateStyle.background
						: styleSheet.withInlineLoading,
					style,
				] }
			/>
		)

	},
)

const
	styleSheet =
		StyleSheet.create({
			withInlineLoading: {
				borderColor: "transparent",
			},
			innerFocusBox: {
				position: "absolute",
				top: 2,
				right: 2,
				bottom: 2,
				left: 2,
				borderWidth: 1,
				borderColor: "transparent",
			},
			innerFocusBoxActive_GRAY_10: {
				borderColor: Color.Token.gray_10.focus_inset,
			},
			innerFocusBoxActive_GRAY_100: {
				borderColor: Color.Token.gray_100.focus_inset,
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
	background: StyleProp<ViewStyle>, text: StyleProp<TextStyle>, icon: string
} {

	if(!states.hovered && !states.pressed && !states.disabled) {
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

	return {
		background: colorStateStyle.background.hovered,
		text: colorStateStyle.text.hovered,
		icon: colorStateStyle.icon.hovered,
	}

}
