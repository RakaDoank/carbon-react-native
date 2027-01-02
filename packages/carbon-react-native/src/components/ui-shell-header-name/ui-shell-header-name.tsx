import {
	Platform,
	StyleSheet,
} from "react-native"

import * as CarbonStyleSheet from "../../carbon-style-sheet"

import {
	Text,
} from "../text"

import type {
	UIShellHeaderNameProps,
} from "./ui-shell-header-name-props"

export function UIShellHeaderName({
	children,
	prefix,
	prefixProps,
	type = "heading_compact_01",
	weight = "600",
	style,
	...props
}: UIShellHeaderNameProps) {

	return (
		<Text
			{ ...props }
			type={ type }
			weight={ weight }
			style={ [
				styleSheet.uiShellHeaderName,
				CarbonStyleSheet.g.flex_row,
				CarbonStyleSheet.g.items_center,
				CarbonStyleSheet.g.ps_05,
				CarbonStyleSheet.g.pe_07,
				style,
			] }
		>
			{ !!prefix && (
				<Text
					{ ...prefixProps }
					type={ prefixProps?.type ?? "body_compact_01" }
					weight={ prefixProps?.weight ?? "400" }
				>
					{ prefix }{ "\u00A0" }
				</Text>
			) }

			{ children }
		</Text>
	)

}

const
	styleSheet =
		StyleSheet.create({
			uiShellHeaderName: Platform.select({
				web: {
					display: "inline-flex" as never,
				},
			}),
		})
