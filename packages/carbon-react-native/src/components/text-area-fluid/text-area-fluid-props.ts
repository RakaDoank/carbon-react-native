import type {
	TextAreaFieldProps,
} from "../text-area-field/text-area-field-props"

export interface TextAreaFluidProps extends Omit<
	TextAreaFieldProps,
	| "hideInteractiveStateIcon"
	| "blockStartNodes"
	| "blockEndNodes"
> {
	label: string,
	helperText?: string,
}
