import type {
	ViewProps,
} from "react-native"

import type {
	FormHelperTextProps,
} from "../form-helper-text/form-helper-text-props"

import type {
	RadioButtonProps,
} from "../radio-button/radio-button-props"

import type {
	RadioButtonGroupHelperTextMode,
} from "./radio-button-group-helper-text-mode"

export interface RadioButtonGroupProps extends ViewProps {
	defaultSelectedValue?: RadioButtonProps["value"],
	selectedValue?: RadioButtonProps["value"],
	orientation?: "vertical" | "horizontal",
	legend: string,
	helperText?: string,
	helperTextMode?: RadioButtonGroupHelperTextMode,
	/**
	 * Set to false if you only want to show your `textLeading` custom node  
	 * Default value is true
	 */
	helperTextModeIcon?: boolean,
	onChange?: (value: RadioButtonGroupProps["selectedValue"]) => void,
	formHelperTextProps?: Omit<
		FormHelperTextProps,
		| "text"
		| "error"
	>,
}
