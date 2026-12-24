import type {
	TextInputProps,
} from "react-native"

import type {
	ViewProps as RNWViewProps,
} from "react-native-web"

import type {
	TextInputFieldInteractiveState,
} from "../text-input-field-interactive-state"

import type {
	RNTextInputRef,
} from "./rn-text-input-ref"

export interface RNTextInputProps extends TextInputProps {
	interactiveState: TextInputFieldInteractiveState,
	dir?: RNWViewProps["dir"],
	ref?: React.Ref<RNTextInputRef>,
}
