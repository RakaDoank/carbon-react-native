import type {
	TextProps,
} from "../text/text-props"

export interface TableCellTextProps extends Omit<
	TextProps,
	| "type"
> {
}
