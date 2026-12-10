import type {
	TableCellIconProps,
} from "../../table-cell-icon/table-cell-icon-props"

import type {
	TableCellHeaderSort,
} from "../table-cell-header-sort"

export interface SortIconProps extends Omit<TableCellIconProps, "Icon"> {
	type: TableCellHeaderSort,
}
