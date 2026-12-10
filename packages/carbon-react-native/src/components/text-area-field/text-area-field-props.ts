import type {
	TextInputFieldProps,
} from "../text-input-field/text-input-field-props"

export interface TextAreaFieldProps extends Omit<TextInputFieldProps, "size" | "multiline" | "secureTextEntry"> {
}
