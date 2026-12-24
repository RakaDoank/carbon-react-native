import type {
	TableCellIconProps,
} from "../../table-cell-icon/table-cell-icon-props"

import type {
	TableCellHeaderSort,
} from "../table-cell-header-sort"

import type {
	SortIconRef,
} from "./sort-icon-ref"

export interface SortIconProps extends Omit<TableCellIconProps, "Icon" | "ref"> {
	type: TableCellHeaderSort,
	ref?: React.Ref<SortIconRef>,
}
