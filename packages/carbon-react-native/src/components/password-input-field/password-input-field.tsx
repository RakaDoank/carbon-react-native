import {
	forwardRef,
} from "react"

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

import type {
	PasswordInputFieldRef,
} from "./password-input-field-ref"

export const PasswordInputField = forwardRef<PasswordInputFieldRef, PasswordInputFieldProps>(
	function PasswordInputField(
		{
			autoComplete = "current-password",
			size = "medium",
			secureTextEntry: secureTextEntryProp,
			blockEndNode,
			...props
		},
		ref,
	) {

		const
			[secureTextEntry, toggleSecureTextEntrySelf] =
				SecureTextEntryControlHook.use(secureTextEntryProp)

		return (
			<TextInputField
				ref={ ref }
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

	},
)
