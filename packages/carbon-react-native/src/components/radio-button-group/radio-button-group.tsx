import {
	useCallback,
	useContext,
	useEffect,
	useImperativeHandle,
	useRef,
	useState,
} from "react"

import {
	StyleSheet,
	View,
	type ViewStyle,
} from "react-native"

import {
	Color,
	Spacing,
} from "@audira/carbon-react-native-elements"

import IconWarningAltFilled from "@carbon/icons/svg/32/warning--alt--filled.svg"
import IconWarningFilled from "@carbon/icons/svg/32/warning--filled.svg"

import * as CarbonStyleSheet from "../../carbon-style-sheet"

import {
	ThemeContext,
} from "../../contexts"

import {
	Box,
	type BoxRef,
} from "../box"

import {
	FormHelperText,
} from "../form-helper-text"

import {
	FormLabel,
} from "../form-label"

import {
	Item,
} from "./_item"

import {
	ItemContext,
} from "./_item-context"

import type {
	RefBase,
} from "./_ref-base"

import type {
	RadioButtonGroupProps,
} from "./radio-button-group-props"

function Component({
	defaultSelectedValue,
	selectedValue: selectedValueProp,
	orientation = "vertical",
	legend,
	helperText,
	helperTextMode = "normal",
	helperTextModeIcon = true,
	onChange,
	formHelperTextProps,
	children,
	role = "radiogroup",
	style,
	ref: forwardedRef,
	...props
}: RadioButtonGroupProps) {

	const
		boxRef =
			useRef<BoxRef>(null),

		ref =
			useRef({
				onChangeEffect: false,
				selectedValue: defaultSelectedValue,
			})

	const
		themeContext =
			useContext(ThemeContext),

		[selectedValueSelf, setSelectedValueSelf] =
			useState(defaultSelectedValue),

		controlled =
			typeof selectedValueProp !== "undefined",

		selectedValue =
			controlled ? selectedValueProp : selectedValueSelf

	const
		setOnChangeGroupEffect: NonNullable<ItemContext["setOnChangeGroupEffect"]> =
			useCallback(value => {
				ref.current.onChangeEffect = value
			}, [])

	useEffect(() => {
		if(ref.current.onChangeEffect) {
			ref.current.onChangeEffect = false
			onChange?.(selectedValue)
		}
	}, [
		selectedValue,
		onChange,
	])

	useImperativeHandle(forwardedRef, () => {
		return Object.defineProperty(
			boxRef.current ?? {} as BoxRef,
			"selectedValue",
			{
				get() {
					return ref.current.selectedValue
				},
				set(value: typeof ref["current"]["selectedValue"]) {
					if(!controlled) {
						ref.current.onChangeEffect = true
						setSelectedValueSelf(value)
					}
				},
				configurable: true,
				enumerable: true,
			},
		) as BoxRef & RefBase
	}, [
		controlled,
	])

	return (
		<Box
			{ ...props }
			role={ role }
			style={ style }
			ref={ boxRef }
		>
			<FormLabel
				label={ legend }
				style={ baseStyle.legend }
			/>

			<View
				style={ [
					baseStyle.wrapper,
					wrapperOrientationStyle[orientation],
				] }
			>
				<ItemContext.Provider
					value={{
						controlled,
						value: selectedValue,
						setValue: setSelectedValueSelf,
						setOnChangeGroupEffect,
						onChangeGroup: onChange,
					}}
				>
					{ children }
				</ItemContext.Provider>
			</View>

			{ !!helperText && (
				<FormHelperText
					{ ...formHelperTextProps }
					error={ helperTextMode === "error" }
					text={ helperText }
					textLeading={
						helperTextModeIcon && helperTextMode === "error" ? (
							<IconWarningFilled
								fill={ mapIconErrorFillColor[themeContext.colorScheme] }
								width={ 18 }
								height={ 18 }
							/>
						) : helperTextModeIcon && helperTextMode === "warning" ? (
							<IconWarningAltFilled
								fill={ mapIconWarningFillColor[themeContext.colorScheme] }
								width={ 18 }
								height={ 18 }
							/>
						) : formHelperTextProps?.textLeading
					}
					style={ [
						baseStyle.formHelperText,
						formHelperTextProps?.style,
					] }
				/>
			) }
		</Box>
	)

}

export const RadioButtonGroup = Object.assign(Component, {
	Item,
})

const
	baseStyle =
		StyleSheet.create({
			wrapper: {
				columnGap: Spacing.spacing_05,
				rowGap: Spacing.spacing_03,
			},
			legend: {
				marginBottom: Spacing.spacing_03,
			},
			formHelperText: {
				marginTop: Spacing.spacing_03,
			},
		}),

	wrapperOrientationStyle =
		StyleSheet.create<Record<NonNullable<RadioButtonGroupProps["orientation"]>, ViewStyle>>({
			vertical: {
				flexDirection: "column",
			},
			horizontal: {
				...CarbonStyleSheet.gObject.flex_wrap,
				flexDirection: "row",
			},
		}),

	mapIconErrorFillColor: Record<ThemeContext["colorScheme"], string> =
		{
			gray_10: Color.Token.gray_10.support_error,
			gray_100: Color.Token.gray_10.support_error,
		},

	mapIconWarningFillColor: Record<ThemeContext["colorScheme"], string> =
		{
			gray_10: Color.Token.gray_10.support_warning,
			gray_100: Color.Token.gray_100.support_warning,
		}
