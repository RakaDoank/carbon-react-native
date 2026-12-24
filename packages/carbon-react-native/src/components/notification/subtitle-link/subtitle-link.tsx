import {
	useContext,
} from "react"

import * as CarbonStyleSheet from "../../../carbon-style-sheet"

import {
	ThemeContext,
} from "../../../contexts"

import {
	VariantContext,
} from "../_variant-context"

import type {
	NotificationColor,
} from "../notification-color"

import {
	Subtitle,
} from "../subtitle"

import type {
	SubtitleLinkProps,
} from "./subtitle-link-props"

export function SubtitleLink({
	style,
	...props
}: SubtitleLinkProps) {

	useContext(ThemeContext)

	const
		variantContext =
			useContext(VariantContext)

	return (
		<Subtitle
			{ ...props }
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
				color: CarbonStyleSheet.color.link_primary,
			},
			high_contrast: {
				color: CarbonStyleSheet.color.link_inverse,
			},
		})
