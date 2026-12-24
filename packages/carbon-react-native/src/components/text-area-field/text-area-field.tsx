import {
	Platform,
	StyleSheet,
} from "react-native"

import {
	Spacing,
	Typography,
} from "@audira/carbon-react-native-elements"

import {
	TextInputField,
} from "../text-input-field"

import type {
	TextAreaFieldProps,
} from "./text-area-field-props"

export function TextAreaField({
	style,
	textAlignVertical = "top",
	textInputStyle,
	...props
}: TextAreaFieldProps) {

	return (
		<TextInputField
			{ ...props }
			multiline
			textAlignVertical={ textAlignVertical }
			style={ [
				styleSheet.textAreaField,
				style,
			] }
			textInputStyle={ [
				styleSheet.rnTextInput,
				textInputStyle,
			] }
		/>
	)

}

const
	styleSheet =
		StyleSheet.create({
			textAreaField: {
				height: "auto",
				minHeight: Spacing.spacing_08,
			},
			rnTextInput: {
				paddingTop: 11,
				paddingBottom: 11,
				height: Typography.TypeSets.body_compact_01.lineHeight * 4 + 22,
				...Platform.select({
					web: {
						resize: "vertical",
					},
				}),
			},
		})
