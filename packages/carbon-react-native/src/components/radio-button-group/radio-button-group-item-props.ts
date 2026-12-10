import type {
	RadioButtonProps,
} from "../radio-button/radio-button-props"

export interface RadioButtonGroupItemProps extends Omit<
	RadioButtonProps,
	| "defaultChecked"
	| "checked"
> {
}
