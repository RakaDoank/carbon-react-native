import {
	SecureTextEntryControlHook,
} from "../../_internal/hooks"

import {
	TextInputField,
} from "../text-input-field"

import {
	GhostIcon,
} from "./_ghost-icon"

import type {
	PasswordInputFieldProps,
} from "./password-input-field-props"

export function PasswordInputField({
	autoComplete = "current-password",
	size = "medium",
	secureTextEntry: secureTextEntryProp,
	blockEndNode,
	...props
}: PasswordInputFieldProps) {

	const
		[secureTextEntry, toggleSecureTextEntrySelf] =
			SecureTextEntryControlHook.use(secureTextEntryProp)

	return (
		<TextInputField
			{ ...props }
			autoComplete={ autoComplete }
			size={ size }
			secureTextEntry={ secureTextEntry }
			blockEndNode={ (<>
				<GhostIcon
					inputSize={ size }
					secureTextEntry={ secureTextEntry }
					onPress={ toggleSecureTextEntrySelf }
				/>

				{ blockEndNode }
			</>) }
		/>
	)

}
