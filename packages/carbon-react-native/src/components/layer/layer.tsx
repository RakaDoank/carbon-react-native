import {
	useContext,
} from "react"

import type {
	ViewStyle,
} from "react-native"

import {
	Color,
	type ColorLayerLevel,
} from "@audira/carbon-react-native-elements"

import {
	MathHelper,
} from "../../_internal/helpers"

import * as CarbonStyleSheet from "../../carbon-style-sheet"

import {
	Box,
} from "../box"

import {
	LayerContext,
} from "./layer-context"

import type {
	LayerProps,
} from "./layer-props"

export function Layer({
	level: levelProp,
	withBackground,
	style,
	...props
}: LayerProps) {

	CarbonStyleSheet.use(bgLevelStyleSheet)

	const
		layerContextLevel =
			useContext(LayerContext),

		value =
			typeof levelProp != "number"
				? MathHelper.clamp(layerContextLevel + 1, Color.Layer.MinLevel, Color.Layer.MaxLevel)
				: levelProp

	return (
		<LayerContext.Provider value={ value }>
			<Box
				{ ...props }
				style={ [
					withBackground
						? bgLevelStyleSheet[value]
						: undefined,
					style,
				] }
			/>
		</LayerContext.Provider>
	)

}

const
	bgLevelStyleSheet =
		CarbonStyleSheet.create<Record<ColorLayerLevel, ViewStyle>>({
			1: {
				backgroundColor: CarbonStyleSheet.color.layer_01,
			},
			2: {
				backgroundColor: CarbonStyleSheet.color.layer_02,
			},
			3: {
				backgroundColor: CarbonStyleSheet.color.layer_03,
			},
		})
