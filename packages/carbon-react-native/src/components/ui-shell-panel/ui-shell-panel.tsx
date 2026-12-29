import {
	useContext,
} from "react"

import {
	Animated,
	StyleSheet,
} from "react-native"

import {
	UIShellContext,
} from "../../_internal/contexts"

import * as CarbonStyleSheet from "../../carbon-style-sheet"

import {
	useLayerStyle,
} from "../../hooks"

import {
	Box,
} from "../box"

import {
	LayerContext,
} from "../layer/layer-context"

import {
	PositionStyle,
} from "./_position-style"

import type {
	UIShellPanelProps,
} from "./ui-shell-panel-props"

export function UIShellPanel({
	role = "complementary",
	style,
	...props
}: UIShellPanelProps) {

	const
		uiShellContext =
			useContext(UIShellContext),

		layer =
			useContext(LayerContext),

		layerStyle =
			useLayerStyle(layer)

	return (
		<AnimatedBox
			{ ...props }
			role={ role }
			style={ [
				styleSheet.uiShellPanel,
				CarbonStyleSheet.g.max_w_full,
				layerStyle,
				uiShellContext.uiShell
					? PositionStyle
					: undefined,
				style,
			] }
		/>
	)

}

const
	AnimatedBox =
		Animated.createAnimatedComponent(Box),

	styleSheet =
		StyleSheet.create({
			uiShellPanel: {
				width: 256,
			},
		})
