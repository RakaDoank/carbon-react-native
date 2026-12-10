import type {
	GhostIconProps as Props,
} from "../../button/ghost-icon/ghost-icon-props"

import type {
	PasswordInputFieldProps,
} from "../password-input-field-props"

export interface GhostIconProps extends Omit<Props, "Icon" | "size"> {
	inputSize: NonNullable<PasswordInputFieldProps["size"]>,
	secureTextEntry: boolean,
}
