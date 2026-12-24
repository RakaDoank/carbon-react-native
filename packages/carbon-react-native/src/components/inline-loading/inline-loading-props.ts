import type {
	BoxProps,
} from "../box"

import type {
	TextProps,
} from "../text/text-props"

import type {
	InlineLoadingState,
} from "./inline-loading-state"

export interface InlineLoadingProps extends Omit<BoxProps, "children"> {
	/**
	 * @default 'active'
	 */
	state?: InlineLoadingState,
	text: string,
	textProps?: Omit<
		TextProps,
		| "children"
		| "type"
	>,
}
