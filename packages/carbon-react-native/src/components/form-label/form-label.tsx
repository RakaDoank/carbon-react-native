import {
	StyleSheet,
} from "react-native"

import * as CarbonStyleSheet from "../../carbon-style-sheet"

import {
	Box,
} from "../box"

import {
	Text,
} from "../text"

import type {
	FormLabelProps,
} from "./form-label-props"

export function FormLabel({
	label,
	labelLeading,
	labelTrailing,
	textProps,
	style,
	...props
}: FormLabelProps) {

	return (
		<Box
			{ ...props }
			style={ [
				CarbonStyleSheet.g.flex_row,
				baseStyle.gap,
				style,
			] }
		>
			{ labelLeading }

			<Text
				{ ...textProps }
				type={ textProps?.type || "label_01" }
				aria-label={ label }
			>
				{ label }
			</Text>

			{ labelTrailing }
		</Box>
	)

}

const
	baseStyle =
		StyleSheet.create({
			gap: {
				columnGap: 8,
			},
		})
