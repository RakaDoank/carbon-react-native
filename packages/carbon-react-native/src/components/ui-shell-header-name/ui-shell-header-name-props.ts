import type {
	TextProps,
} from "../text/text-props"

export interface UIShellHeaderNameProps extends TextProps {
	prefix?: string,
	prefixProps?: Omit<TextProps, "children">,
}
