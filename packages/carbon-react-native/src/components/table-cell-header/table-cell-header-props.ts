import type {
	PressableProps,
} from "react-native"

import type {
	PressableProps as RNWPressableProps,
} from "react-native-web"

import type {
	TableCellProps,
} from "../table-cell/table-cell-props"

import type {
	TableCellHeaderSort,
} from "./table-cell-header-sort"

export interface TableCellHeaderProps extends
	Omit<
		PressableProps,
		| "children"
		| "style"
	>,
	TableCellProps
{
	/**
	 * Render the sort icon either ascending (arrow up), or descending (arrow up rotated), or none (arrows vertical).
	 * 
	 * This is just an icon rendering, you have to sort your actual data manually.
	 */
	defaultSort?: TableCellHeaderSort,
	/**
	 * Render the sort icon either ascending (arrow up), or descending (arrow up rotated), or none (arrows vertical).
	 * 
	 * This is just an icon rendering, you have to sort your actual data manually.
	 */
	sort?: TableCellHeaderSort,
	onChangeSort?: (sort: TableCellHeaderSort) => void,
	dir?: RNWPressableProps["dir"],
}
