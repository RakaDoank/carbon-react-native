import type {
	SvgProps,
} from "react-native-svg"

import type {
	BoxProps,
} from "../../box/box-props"

import type {
	BaseColorProps,
} from "../../button/base-color"

import type {
	TextProps,
} from "../../text/text-props"

export interface BaseProps extends Omit<BoxProps, "children"> {
	title?: string,
	/**
	 * You can fill it with string or number to render quickly useful message.  
	 * Alternatively, you can use `<Notification.Subtitle>` with `<Notification.SubtitleLink>` if necessary
	 */
	body?: React.ReactNode,
	inline?: boolean,

	Icon?: BaseColorProps["Icon"],
	iconProps?: Omit<SvgProps, "width" | "height">,
	iconContainerStyle?: BoxProps["style"],

	iconClose?: boolean,
	onPressIconClose?: BaseColorProps["onPress"],
	iconCloseProps?: Omit<
		SvgProps,
		| "width"
		| "height"
	>,
	iconCloseButtonProps?: Omit<
		BaseColorProps,
		| "text"
		| "size"
		| "icon"
		| "iconNode"
		| "colorStateStyle"
		| "onPress"
	>,

	nodes?: Partial<Record<
		| "beforeContentContainer"
		| "beforeButtonClose"
		| "afterContentContainer"
		| "beforeContentContainerEnd",
		React.ReactNode
	>>,

	titleStyle?: TextProps["style"],
	leftBarStyle?: BoxProps["style"],
	leftContainerStyle?: BoxProps["style"],
	contentContainerStyle?: BoxProps["style"],
}
