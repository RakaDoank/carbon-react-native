import {
	SecureTextEntryControlHook,
} from "../../_internal/hooks"

import {
	GhostIcon,
} from "../password-input-field/_ghost-icon"

import {
	TextInputFluid,
} from "../text-input-fluid"

import type {
	PasswordInputFluidProps,
} from "./password-input-fluid-props"

export function PasswordInputFluid({
	autoComplete = "current-password",
	secureTextEntry: secureTextEntryProp,
	blockEndNode,
	...props
}: PasswordInputFluidProps) {

	const
		[secureTextEntry, toggleSecureTextEntrySelf] =
			SecureTextEntryControlHook.use(secureTextEntryProp)

	return (
		<TextInputFluid
			{ ...props }
			autoComplete={ autoComplete }
			secureTextEntry={ secureTextEntry }
			blockEndNode={ (<>
				<GhostIcon
					inputSize="medium"
					secureTextEntry={ secureTextEntry }
					onPress={ toggleSecureTextEntrySelf }
				/>

				{ blockEndNode }
			</>) }
		/>
	)

}
