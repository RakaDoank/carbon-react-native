import {
	useCallback,
	useContext,
} from "react"

import type {
	ViewStyle,
} from "react-native"

import type {
	ColorLayerLevel,
} from "@audira/carbon-react-native-elements"

import {
	UIShellContext,
} from "../../_internal/contexts"

import * as CarbonStyleSheet from "../../carbon-style-sheet"

import {
	useStyle as useLayerStyle,
} from "../../hooks/layer"

import {
	Box,
} from "../box"

import {
	LayerContext,
} from "../layer/layer-context"

import {
	UIShellHeaderHamburger,
} from "../ui-shell-header-hamburger"

import type {
	UIShellHeaderProps,
} from "./ui-shell-header-props"

export function UIShellHeader({
	children,
	role = "banner",
	style,
	...props
}: UIShellHeaderProps) {

	CarbonStyleSheet.use([carbonStyleSheet, borderColorStyleByLayer])

	const
		uiShellContext =
			useContext(UIShellContext),

		layer =
			useContext(LayerContext),

		layerStyle =
			useLayerStyle(layer),

		onPressHamburger =
			useCallback(() => {
				if(uiShellContext.startPanelRef) {
					uiShellContext.startPanelVisible(!uiShellContext.startPanelRef.visible)
				}
			}, [
				uiShellContext,
			])

	return (
		<Box
			{ ...props }
			role={ role }
			style={ [
				CarbonStyleSheet.g.flex_row,
				CarbonStyleSheet.g.items_stretch,
				carbonStyleSheet.uiShellHeader,
				uiShellContext.uiShell
					? CarbonStyleSheet.g.sticky
					: undefined,
				layerStyle,
				borderColorStyleByLayer[`layer_${layer}`],
				style,
			] }
		>
			{ uiShellContext.startPanelCollapsbleMode != "manual" && (
				<UIShellHeaderHamburger
					onPress={ onPressHamburger }
					style={ uiShellContext.startPanelCollapsbleMode == "default" ? carbonStyleSheet.hamburgerOnDefaultCollapsable : undefined }
				/>
			) }

			{ children }
		</Box>
	)

}

const
	carbonStyleSheet =
		CarbonStyleSheet.create({
			uiShellHeader: {
				top: 0,
				left: 0,
				height: 48,
				borderBottomWidth: 1,
			},
			hamburgerOnDefaultCollapsable: {
				display: "flex",
				[CarbonStyleSheet.breakpoint.large]: {
					display: "none",
				},
			},
		}),

	borderColorStyleByLayer =
		CarbonStyleSheet.create<Record<`layer_${ColorLayerLevel}`, Pick<ViewStyle, "borderBottomColor">>>({
			layer_1: {
				borderBottomColor: CarbonStyleSheet.color.border_subtle_01,
			},
			layer_2: {
				borderBottomColor: CarbonStyleSheet.color.border_subtle_02,
			},
			layer_3: {
				borderBottomColor: CarbonStyleSheet.color.border_subtle_03,
			},
		})
