import type {
	BoxProps,
} from "../box/box-props"

import type {
	TextProps,
} from "../text/text-props"

export interface TableHeaderProps extends Omit<BoxProps, "children"> {
	title: string,
	description?: string,
	titleProps?: Omit<
		TextProps,
		| "type"
		| "children"
	>,
	descriptionProps?: Omit<
		TextProps,
		| "type"
		| "children"
	>,
}
