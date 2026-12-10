import type {
	TextInputFieldProps,
} from "../text-input-field/text-input-field-props"

export interface TextInputProps extends Omit<
	TextInputFieldProps,
	| "hideInteractiveStateIcon"
> {
	label: string,
	helperText?: string,
}
