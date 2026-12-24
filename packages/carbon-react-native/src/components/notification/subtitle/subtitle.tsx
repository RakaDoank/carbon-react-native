import {
	useContext,
} from "react"

import * as CarbonStyleSheet from "../../../carbon-style-sheet"

import {
	ThemeContext,
} from "../../../contexts"

import {
	Text,
} from "../../text"

import {
	VariantContext,
} from "../_variant-context"

import type {
	NotificationColor,
} from "../notification-color"

import type {
	SubtitleProps,
} from "./subtitle-props"

export function Subtitle({
	style,
	...props
}: SubtitleProps) {

	useContext(ThemeContext)

	const
		variantContext =
			useContext(VariantContext)

	return (
		<Text
			{ ...props }
			type="body_compact_01"
			style={ [
				mapTextColorStyle[variantContext.color],
				style,
			] }
		/>
	)

}

const
	mapTextColorStyle =
		CarbonStyleSheet.create<Record<NotificationColor, {
			color: string
		}>>({
			low_contrast: {
				color: CarbonStyleSheet.color.text_primary,
			},
			high_contrast: {
				color: CarbonStyleSheet.color.text_inverse,
			},
		})
