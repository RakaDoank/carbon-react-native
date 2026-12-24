import type {
	PressableProps,
} from "react-native"

import type {
	ViewProps as RNWViewProps,
} from "react-native-web"

import type {
	BoxProps,
} from "../box"

import type {
	FormLabelProps,
} from "../form-label/form-label-props"

import type {
	RadioButtonInputInteractiveState,
} from "../radio-button-input/radio-button-input-interactive-state"

import type {
	RadioButtonInputProps,
} from "../radio-button-input/radio-button-input-props"

export interface RadioButtonProps extends Omit<BoxProps, "children"> {
	defaultChecked?: boolean,
	checked?: boolean,
	value?: RadioButtonInputProps["value"],
	interactiveState?: RadioButtonInputInteractiveState,
	label: string,
	onChange?: RadioButtonInputProps["onChange"],
	onPress?: RadioButtonInputProps["onPress"],
	radioButtonInputProps?: Omit<
		RadioButtonInputProps,
		| "controlled"
		| "checked"
		| "value"
		| "interactiveState"
		| "role"
		| "onChange"
	>,
	formLabelProps?: Omit<FormLabelProps, "label">,
	pressableProps?: Omit<
		PressableProps,
		| "role"
		| "style"
		| "onPress"
	> & {
		style?: BoxProps["style"],
	},
	dir?: RNWViewProps["dir"],
}
