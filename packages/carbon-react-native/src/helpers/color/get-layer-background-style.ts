import type {
	ViewStyle,
} from "react-native"

import type {
	ColorLayerLevel,
} from "@audira/carbon-react-native-elements"

import {
	layer_01,
	layer_02,
	layer_03,
} from "../../carbon-style-sheet/color"

import {
	create,
} from "../../carbon-style-sheet/create"

const bgLevelStyleSheet = create<Record<`layer_${ColorLayerLevel}`, ViewStyle>>({
	layer_1: {
		backgroundColor: layer_01,
	},
	layer_2: {
		backgroundColor: layer_02,
	},
	layer_3: {
		backgroundColor: layer_03,
	},
})

export function getLayerBackgroundStyle(layer: ColorLayerLevel) {
	return bgLevelStyleSheet[`layer_${layer}`]
}
