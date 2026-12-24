import {
	useCallback,
	useContext,
	useImperativeHandle,
	useRef,
} from "react"

import {
	Pressable,
	StyleSheet,
	type PressableProps,
	type TextStyle,
} from "react-native"

import {
	Spacing,
} from "@audira/carbon-react-native-elements"

import {
	GlobalConfigContext,
} from "../../_internal/contexts"

import * as CarbonStyleSheet from "../../carbon-style-sheet"

import {
	ThemeContext,
} from "../../contexts"

import {
	Box,
	type BoxRef,
} from "../box"

import {
	FormLabel,
} from "../form-label"

import {
	RadioButtonInput,
	type RadioButtonInputInteractiveState,
	type RadioButtonInputRef,
} from "../radio-button-input"

import type {
	RadioButtonProps,
} from "./radio-button-props"

import type {
	RadioButtonRefBase,
} from "./radio-button-ref-base"

export function RadioButton({
	defaultChecked,
	checked,
	value,
	interactiveState = "normal",
	label,
	role = "radio",
	"aria-label": ariaLabel,
	onChange,
	onPress,
	radioButtonInputProps,
	formLabelProps,
	pressableProps,
	style,
	dir,
	ref,
	...props
}: RadioButtonProps) {

	useContext(ThemeContext)

	const
		radioButtonInputRef =
			useRef<RadioButtonInputRef>(null),

		globalConfigContext =
			useContext(GlobalConfigContext),

		boxRef =
			useRef<BoxRef>(null),

		pressHandler: NonNullable<PressableProps["onPress"]> =
			useCallback(event => {
				onPress?.(event)
				if(radioButtonInputRef.current) {
					radioButtonInputRef.current.checked = true
				}
			}, [
				onPress,
			])

	useImperativeHandle(ref, () => {
		return Object.defineProperty(
			boxRef.current ?? {} as BoxRef,
			"checked",
			{
				get() {
					return !!radioButtonInputRef.current?.checked
				},
				set(value: boolean) {
					if(radioButtonInputRef.current) {
						radioButtonInputRef.current.checked = value
					}
				},
				configurable: true,
				enumerable: true,
			},
		) as BoxRef & RadioButtonRefBase
	}, [])

	return (
		<Box
			{ ...props }
			aria-label={ ariaLabel || label }
			dir={ dir ?? globalConfigContext.rtl ? "rtl" : undefined }
			style={ [
				CarbonStyleSheet.g.flex_row,
				style,
			] }
			ref={ boxRef }
		>
			<Pressable
				{ ...pressableProps }
				role={ role }
				disabled={ interactiveState === "disabled" }
				aria-label={ pressableProps?.["aria-label"] ?? label }
				onPress={ pressHandler }
				style={ [
					CarbonStyleSheet.g.absolute,
					CarbonStyleSheet.g.w_full,
					CarbonStyleSheet.g.h_full,
					baseStyle.pressable,
					pressableProps?.style,
				] }
			/>

			<RadioButtonInput
				{ ...radioButtonInputProps }
				role="none"
				defaultChecked={ defaultChecked }
				checked={ checked }
				value={ value }
				interactiveState={ interactiveState }
				onChange={ onChange }
				onPress={ onPress }
				style={ [
					baseStyle.radioButtonInput,
					radioButtonInputProps?.style,
				] }
				ref={ radioButtonInputRef }
			/>

			<FormLabel
				{ ...formLabelProps }
				label={ label }
				textProps={{
					...formLabelProps?.textProps,
					type: formLabelProps?.textProps?.type || "body_compact_01",
					style: [
						textColorStyle[interactiveState],
						formLabelProps?.textProps?.style,
					],
				}}
				style={ [
					CarbonStyleSheet.g.flex_1,
					baseStyle.label,
					formLabelProps?.style,
				] }
			/>
		</Box>
	)

}

const
	baseStyle =
		StyleSheet.create({
			pressable: {
				zIndex: 1,
			},
			radioButtonInput: {
				zIndex: 2,
			},
			label: {
				marginStart: Spacing.spacing_03,
			},
		}),

	textColorStyle =
		CarbonStyleSheet.create<
			Record<RadioButtonInputInteractiveState, TextStyle>
		>({
			normal: {
				color: CarbonStyleSheet.color.text_primary,
			},
			disabled: {
				color: CarbonStyleSheet.color.text_disabled,
			},
			error: {
				color: CarbonStyleSheet.color.text_primary,
			},
			read_only: {
				color: CarbonStyleSheet.color.text_primary,
			},
			warning: {
				color: CarbonStyleSheet.color.text_primary,
			},
		})
