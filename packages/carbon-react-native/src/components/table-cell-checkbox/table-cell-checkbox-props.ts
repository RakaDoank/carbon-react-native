import type {
	CheckboxInputProps,
} from "../checkbox-input/checkbox-input-props"

import type {
	TableCellProps,
} from "../table-cell/table-cell-props"

import type {
	TableCellCheckboxInteractiveState,
} from "./table-cell-checkbox-interactive-state"

type PickedCheckboxInputProps = Pick<
	CheckboxInputProps,
	| "defaultChecked"
	| "checked"
	| "onChange"
>

export interface TableCellCheckboxProps extends Omit<TableCellProps, "children">, PickedCheckboxInputProps {
	/**
	 * For `normal` and `disabled`, pass it from the `TableRow`, or `TableRowCollapsible`
	 */
	interactiveState?: TableCellCheckboxInteractiveState,
	checkboxInputProps?: Omit<CheckboxInputProps, keyof PickedCheckboxInputProps>,
}
