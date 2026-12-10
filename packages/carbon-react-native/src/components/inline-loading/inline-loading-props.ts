import type {
	ViewProps,
} from "react-native"

import type {
	TextProps,
} from "../text/text-props"

import type {
	InlineLoadingState,
} from "./inline-loading-state"

export interface InlineLoadingProps extends Omit<ViewProps, "children"> {
	/**
	 * @default 'active'
	 */
	state?: InlineLoadingState,
	text: string,
	textProps?: Omit<
		TextProps,
		| "children"
		| "type"
	>
}
