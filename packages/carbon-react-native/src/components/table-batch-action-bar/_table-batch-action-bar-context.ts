import {
	createContext,
} from "react"

import type {
	TableBatchActionBarSize,
} from "./table-batch-action-bar-size"

export interface TableBatchActionBarContext {
	size: TableBatchActionBarSize,
}

export const TableBatchActionBarContext = createContext<TableBatchActionBarContext>({
	size: "large",
})
