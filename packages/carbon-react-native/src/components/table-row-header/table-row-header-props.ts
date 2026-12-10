import type {
	BoxProps,
} from "../box/box-props"

import type {
	TableRowProps,
} from "../table-row/table-row-props"

export interface TableRowHeaderProps extends
	BoxProps,
	Pick<TableRowProps, "size">
{
}
