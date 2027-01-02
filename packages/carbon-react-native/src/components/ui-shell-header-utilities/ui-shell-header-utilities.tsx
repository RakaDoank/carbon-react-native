import * as CarbonStyleSheet from "../../carbon-style-sheet"

import {
	Box,
} from "../box"

import type {
	UIShellHeaderUtilitiesProps,
} from "./ui-shell-header-utilities-props"

export function UIShellHeaderUtilities({
	style,
	...props
}: UIShellHeaderUtilitiesProps) {

	return (
		<Box
			{ ...props }
			style={ [
				CarbonStyleSheet.g.flex_auto,
				CarbonStyleSheet.g.flex_row,
				CarbonStyleSheet.g.justify_end,
				style,
			] }
		/>
	)

}
