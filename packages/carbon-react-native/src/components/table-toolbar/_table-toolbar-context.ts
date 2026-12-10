import {
	createContext,
} from "react"

import type {
	TableToolbarSize,
} from "./table-toolbar-size"

export interface TableToolbarContext {
	size: TableToolbarSize,
}

export const TableToolbarContext = createContext<TableToolbarContext>({
	size: "large",
})
