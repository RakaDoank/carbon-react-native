import {
	forwardRef,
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

import type {
	SubtitleRef,
} from "./subtitle-ref"

export const Subtitle = forwardRef<SubtitleRef, SubtitleProps>(
	function Subtitle(
		{
			style,
			...props
		},
		ref,
	) {

		useContext(ThemeContext)

		const
			variantContext =
				useContext(VariantContext)

		return (
			<Text
				{ ...props }
				ref={ ref }
				type="body_compact_01"
				style={ [
					mapTextColorStyle[variantContext.color],
					style,
				] }
			/>
		)

	},
)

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
