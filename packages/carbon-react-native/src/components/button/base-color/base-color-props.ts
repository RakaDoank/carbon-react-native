import type {
	StyleProp,
	TextStyle,
	ViewStyle,
} from "react-native"

import type {
	BaseProps,
} from "../base/base-props"

import type {
	BaseColorState,
} from "./base-color-state"

export interface BaseColorProps extends Omit<BaseProps, "iconNode"> {
	android_rippleEffectColor: string,
	colorStateStyle: {
		background: Record<BaseColorState, StyleProp<ViewStyle>>,
		text: Record<BaseColorState, StyleProp<TextStyle>>,
		icon: Record<BaseColorState, string>,
	},
	/**
	 * Renders a inner bordered box when on focus
	 * @default true
	 */
	innerFocusBox?: boolean,
	/**
	 * It extends `iconNode` prop from `BaseProps` to add one argument at start for icon coloring
	 */
	iconNode?: (
		/**
		 * Use this param to coloring an icon correctly according each variant of button and its state, like focused, disabled, etc.
		 */
		iconColorState: string,
		...params: Parameters<NonNullable<BaseProps["iconNode"]>>
	) => React.ReactNode,
}
