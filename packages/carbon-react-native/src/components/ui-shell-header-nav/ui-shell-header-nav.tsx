import {
	useContext,
} from "react"

import {
	type ViewStyle,
} from "react-native"

import type {
	ColorLayerLevel,
} from "@audira/carbon-react-native-elements"

import * as CarbonStyleSheet from "../../carbon-style-sheet"

import {
	Box,
} from "../box"

import {
	LayerContext,
} from "../layer/layer-context"

import {
	Item,
} from "./_item"

import type {
	UIShellHeaderNavProps,
} from "./ui-shell-header-nav-props"

function UIShellHeaderNav_({
	children,
	style,
	...props
}: UIShellHeaderNavProps) {

	CarbonStyleSheet.use(borderColorStyleByLayer)

	const layer = useContext(LayerContext)

	return (
		<Box
			{ ...props }
			style={ [
				CarbonStyleSheet.g.flex_row,
				carbonStyleSheet.uiShellHeaderNav,
				style,
			] }
		>
			<Box
				style={ [
					CarbonStyleSheet.g.self_center,
					carbonStyleSheet.border,
					borderColorStyleByLayer[`layer_${layer}`],
					CarbonStyleSheet.g.me_05,
				] }
			/>
			{ children }
		</Box>
	)

}

export const UIShellHeaderNav = Object.assign(
	UIShellHeaderNav_,
	{
		Item,
	},
)

const
	carbonStyleSheet =
		CarbonStyleSheet.create({
			uiShellHeaderNav: {
				display: "none",
				[CarbonStyleSheet.breakpoint.large]: {
					display: "flex",
				},
			},
			border: {
				width: 1,
				height: 24,
			},
		}),

	borderColorStyleByLayer =
		CarbonStyleSheet.create<Record<`layer_${ColorLayerLevel}`, Pick<ViewStyle, "backgroundColor">>>({
			layer_1: {
				backgroundColor: CarbonStyleSheet.color.border_subtle_01,
			},
			layer_2: {
				backgroundColor: CarbonStyleSheet.color.border_subtle_02,
			},
			layer_3: {
				backgroundColor: CarbonStyleSheet.color.border_subtle_03,
			},
		})
