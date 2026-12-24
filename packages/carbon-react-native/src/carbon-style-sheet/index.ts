import {
	StyleSheet as RNStyleSheet,
	type ImageStyle,
	type TextStyle,
	type ViewStyle,
} from "react-native"

import * as color from "./color"

import * as g from "./g"
import * as gObject from "./g-object"

export const absoluteFill = RNStyleSheet.absoluteFill
export const flatten = (
	styles: Record<string, ViewStyle | ImageStyle | TextStyle>[],
) => RNStyleSheet.flatten(styles)
export const hairlineWidth = RNStyleSheet.hairlineWidth
export const setStyleAttributePreprocessor = RNStyleSheet.setStyleAttributePreprocessor

export {
	color,
	g,
	gObject,
}

export * from "./breakpoint"
export * from "./create"
export * from "./use"
