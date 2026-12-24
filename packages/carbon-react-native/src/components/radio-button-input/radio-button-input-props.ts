import type {
	PressableProps,
	ViewProps,
} from "react-native"

import type {
	RadioButtonInputInteractiveState,
} from "./radio-button-input-interactive-state"

import type {
	RadioButtonInputRef,
} from "./radio-button-input-ref"

export interface RadioButtonInputProps extends Omit<
	PressableProps,
	| "children"
	| "disabled"
	| "style"
> {
	defaultChecked?: boolean,
	checked?: boolean,
	value?: string | number,
	interactiveState?: RadioButtonInputInteractiveState,
	onChange?: (
		checked: NonNullable<RadioButtonInputProps["checked"]>,
		value: RadioButtonInputProps["value"],
	) => void,
	style?: ViewProps["style"],
	ref?: React.Ref<RadioButtonInputRef>,
}
