import type {
	TextInputFieldProps,
} from "../text-input-field/text-input-field-props"

export interface TextInputFluidProps extends Omit<
	TextInputFieldProps,
	| "size"
	| "hideInteractiveStateIcon"
> {
	label: string,
	helperText?: string,
}
