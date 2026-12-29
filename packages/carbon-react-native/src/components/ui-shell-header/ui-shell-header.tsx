import {
	useContext,
} from "react"

import {
	UIShellContext,
} from "../../_internal/contexts"

import * as CarbonStyleSheet from "../../carbon-style-sheet"

import {
	Box,
} from "../box"

import type {
	UIShellHeaderProps,
} from "./ui-shell-header-props"

export function UIShellHeader({
	role = "banner",
	style,
	...props
}: UIShellHeaderProps) {

	CarbonStyleSheet.use(carbonStyleSheet)

	const
		uiShellContext =
			useContext(UIShellContext)

	return (
		<Box
			{ ...props }
			role={ role }
			style={ [
				carbonStyleSheet.uiShellHeader,
				uiShellContext.uiShell
					? CarbonStyleSheet.g.sticky
					: undefined,
				style,
			] }
		/>
	)

}

const
	carbonStyleSheet =
		CarbonStyleSheet.create({
			uiShellHeader: {
				top: 0,
				left: 0,
				height: 48,
				backgroundColor: CarbonStyleSheet.color.background,
			},
		})
