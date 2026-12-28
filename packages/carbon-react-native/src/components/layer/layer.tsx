import {
	useContext,
} from "react"

import {
	Color,
} from "@audira/carbon-react-native-elements"

import {
	MathHelper,
} from "../../_internal/helpers"

import {
	useLayerStyle,
} from "../../hooks"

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

	const
		layerContextLevel =
			useContext(LayerContext),

		value =
			typeof levelProp != "number"
				? MathHelper.clamp(layerContextLevel + 1, Color.Layer.MinLevel, Color.Layer.MaxLevel)
				: levelProp,

		layerStyle =
			useLayerStyle(value)

	return (
		<LayerContext.Provider value={ value }>
			<Box
				{ ...props }
				style={ [
					withBackground
						? layerStyle
						: undefined,
					style,
				] }
			/>
		</LayerContext.Provider>
	)

}
