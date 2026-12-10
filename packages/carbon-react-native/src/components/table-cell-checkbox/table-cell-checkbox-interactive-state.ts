import type {
	CheckboxInputInteractiveState,
} from "../checkbox-input/checkbox-input-interactive-state"

import type {
	TableRowInteractiveState,
} from "../table-row/table-row-interactive-state"

export type TableCellCheckboxInteractiveState =
	Exclude<
		CheckboxInputInteractiveState,
		TableRowInteractiveState
	>
