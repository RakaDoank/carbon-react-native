import type {
	PressableProps,
	ViewProps,
} from "react-native"

import type {
	ViewProps as RNWViewProps,
} from "react-native-web"

import type {
	SvgProps,
} from "react-native-svg"

import type {
	BoxProps,
} from "../../box/box-props"

import type {
	InlineLoadingProps,
} from "../../inline-loading/inline-loading-props"

import type {
	TextProps,
} from "../../text/text-props"

import type {
	Size,
} from "../size"

import type {
	BaseRef,
} from "./base-ref"

export interface BaseProps extends Omit<PressableProps, "children" | "style"> {
	/**
	 * Refer to https://carbondesignsystem.com/components/button/style/#sizes  
	 * Default is `large_productive`
	 */
	size?: Size,
	text?: string,
	textProps?: Omit<TextProps, "type" | "children">,
	textContainerProps?: Omit<BoxProps, "children">,
	Icon?: React.FunctionComponent<SvgProps>,
	iconProps?: Omit<SvgProps, "children">,
	/**
	 * This is an experimental to render an icon near at the start of text.
	 */
	IconAlt?: React.FunctionComponent<SvgProps>,
	iconAltProps?: Omit<SvgProps, "children">,
	/**
	 * This prop is useful to custom render at the icon position.  
	 * `iconNode` takes precedence even if {@linkcode icon} prop is present.
	 */
	iconNode?: (
		/**
		 * Use this param to resize icon view correctly according to each size of button
		 */
		iconSize: number,
		/**
		 * Use this style to keep icon style nicely center aligned vertically with text
		 */
		iconStyle: SvgProps["style"],
	) => React.ReactNode,
	nodes?: Partial<Record<"prepend" | "append", React.ReactNode>>,
	/**
	 * Pass this `InlineLoading` component to render the loading inside of button.  
	 * The Text of Button will be used if `inlineLoadingProps.text` is empty.  
	 * If you pass `inlineLoadingProps.state` with `inactive` value, the `InlineLoading` component will not be rendered.
	 */
	InlineLoading?: React.FunctionComponent<InlineLoadingProps>,
	inlineLoadingProps?: Omit<InlineLoadingProps, "text"> & {
		text?: string,
	},
	dir?: RNWViewProps["dir"],
	style?: ViewProps["style"],
	ref?: React.Ref<BaseRef>,
}
