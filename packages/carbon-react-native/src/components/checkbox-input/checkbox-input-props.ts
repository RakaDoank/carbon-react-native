import type {
	PressableProps,
	ViewProps,
} from "react-native"

import type {
	CheckboxInputInteractiveState,
} from "./checkbox-input-interactive-state"

import type {
	CheckboxInputRef,
} from "./checkbox-input-ref"

import type {
	CheckboxInputState,
} from "./checkbox-input-state"

export interface CheckboxInputProps extends Omit<
	PressableProps,
	| "defaultValue"
	| "value"
	| "children"
	| "disabled"
	| "style"
> {
	defaultChecked?: CheckboxInputState,
	checked?: CheckboxInputState,
	interactiveState?: CheckboxInputInteractiveState,
	onChange?: (value: CheckboxInputState) => void,
	style?: ViewProps["style"],
	ref?: React.Ref<CheckboxInputRef>,
}
