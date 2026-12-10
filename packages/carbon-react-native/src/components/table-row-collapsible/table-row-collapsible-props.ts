import type {
	PressableProps,
} from "react-native"

import type {
	BoxProps,
} from "../box/box-props"

import type {
	CollapsibleProps,
} from "../collapsible/collapsible-props"

import type {
	TableRowProps,
} from "../table-row/table-row-props"

import type {
	TableCellChevronProps,
} from "./_table-cell-chevron/table-cell-chevron-props"

type PickedCollapsibleProps = Pick<
	CollapsibleProps,
	| "open"
	| "motion"
	| "onToggle"
	| "onClosed"
	| "onOpened"
>

export interface TableRowCollapsibleProps extends TableRowProps, PickedCollapsibleProps {
	defaultOpen?: boolean,
	/**
	 * Render your views as collapsible content
	 */
	content?: React.ReactNode,
	contentContainerProps?: Omit<BoxProps, "children">,
	collapsibleProps?: Omit<CollapsibleProps, keyof PickedCollapsibleProps>,
	tableCellChevronProps?: TableCellChevronProps,
	/**
	 * This is shortcut of `tableCellChevronProps.pressableProps.onPress`.
	 * The `tableCellChevronProps.pressableProps.onPress` takes precedence over this prop.
	 */
	onPressChevron?: PressableProps["onPress"],
}
