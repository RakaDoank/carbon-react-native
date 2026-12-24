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

import * as CarbonStyleSheet from "../../carbon-style-sheet"

import {
	ThemeContext,
} from "../../contexts"

import {
	Box,
	type BoxRef,
} from "../box"

import {
	CheckboxInput,
	type CheckboxInputInteractiveState,
	type CheckboxInputRef,
} from "../checkbox-input"

import {
	FormLabel,
} from "../form-label"

import type {
	CheckboxProps,
} from "./checkbox-props"

import type {
	CheckboxRefBase,
} from "./checkbox-ref-base"

export function Checkbox({
	defaultChecked,
	checked,
	interactiveState = "normal",
	label,
	role = "checkbox",
	"aria-label": ariaLabel,
	onChange,
	onPress,
	checkboxInputProps,
	formLabelProps,
	pressableProps,
	style,
	ref,
	...props
}: CheckboxProps) {

	useContext(ThemeContext)

	const
		checkboxInputRef =
			useRef<CheckboxInputRef>(null),

		boxRef =
			useRef<BoxRef>(null),

		pressHandler: NonNullable<PressableProps["onPress"]> =
			useCallback(event => {
				onPress?.(event)
				if(checkboxInputRef.current) {
					checkboxInputRef.current.checked =
						checkboxInputRef.current.checked === null
							? true
							: !checkboxInputRef.current.checked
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
					return checkboxInputRef.current?.checked ?? false
				},
				set(value_: CheckboxInputRef["checked"]) {
					if(checkboxInputRef.current) {
						checkboxInputRef.current.checked = value_
					}
				},
				configurable: true,
				enumerable: true,
			},
		) as BoxRef & CheckboxRefBase
	}, [])

	return (
		<Box
			{ ...props }
			aria-label={ ariaLabel || label }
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

			<CheckboxInput
				{ ...checkboxInputProps }
				role="none"
				defaultChecked={ defaultChecked }
				checked={ checked }
				interactiveState={ interactiveState }
				onChange={ onChange }
				onPress={ onPress }
				style={ [
					baseStyle.checkboxInput,
					checkboxInputProps?.style,
				] }
				ref={ checkboxInputRef }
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
			checkboxInput: {
				zIndex: 2,
			},
			label: {
				marginStart: Spacing.spacing_03,
			},
		}),

	textColorStyle =
		CarbonStyleSheet.create<
			Record<CheckboxInputInteractiveState, TextStyle>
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
