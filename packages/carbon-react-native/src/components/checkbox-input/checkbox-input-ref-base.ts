import type {
	CheckboxInputState,
} from "./checkbox-input-state"

export interface CheckboxInputRefBase {
	/**
	 * The current and setter checked value. The setter does nothing if `checked` component prop is defined.
	 */
	checked: CheckboxInputState,
}
