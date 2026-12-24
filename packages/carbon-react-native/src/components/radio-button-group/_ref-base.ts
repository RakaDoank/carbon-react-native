import type {
	RadioButtonProps,
} from "../radio-button/radio-button-props"

export interface RefBase {
	/**
	 * The current and setter selected value. The setter does nothing if `controlled` prop is true.
	 */
	selectedValue: RadioButtonProps["value"],
}
