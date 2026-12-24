import {
	SecureTextEntryControlHook,
} from "../../_internal/hooks"

import {
	GhostIcon,
} from "../password-input-field/_ghost-icon"

import {
	TextInput,
} from "../text-input"

import type {
	PasswordInputProps,
} from "./password-input-props"

export function PasswordInput({
	autoComplete = "current-password",
	size = "medium",
	secureTextEntry: secureTextEntryProp,
	blockEndNode,
	...props
}: PasswordInputProps) {

	const
		[secureTextEntry, toggleSecureTextEntrySelf] =
			SecureTextEntryControlHook.use(secureTextEntryProp)

	return (
		<TextInput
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
