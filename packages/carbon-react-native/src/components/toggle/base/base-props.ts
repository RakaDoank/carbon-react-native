import type {
	PressableProps,
} from "react-native"

import type {
	ViewProps as RNWViewProps,
} from "react-native-web"

import type {
	BoxProps,
} from "../../box/box-props"

import type {
	FormLabelProps,
} from "../../form-label/form-label-props"

import type {
	SwitchProps,
} from "../../switch/switch-props"

import type {
	TextProps,
} from "../../text/text-props"

import type {
	State,
} from "../state"

export interface BaseProps extends Omit<BoxProps, "children"> {
	/**
	 * @default 'normal'
	 */
	state?: State,
	defaultValue?: boolean,
	value?: boolean,
	label?: string,
	actionText?: string,
	onChange?: SwitchProps["onChange"],
	formLabelProps?: Omit<
		FormLabelProps,
		| "label"
	>,
	actionTextProps?: Omit<TextProps, "children">,
	pressableProps?: Omit<
		PressableProps,
		| "aria-checked"
		| "role"
		| "style"
	> & {
		style?: BoxProps["style"],
	},
	switchProps?: Omit<
		SwitchProps,
		| "controlled"
		| "value"
		| "onChange"
		| "motion"
		| "role"
		| "aria-checked"
	>,
	dir?: RNWViewProps["dir"],
}
