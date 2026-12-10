import {
	useContext,
} from "react"

import type {
	Size,
} from "../button/size"

import {
	TableToolbarContext,
} from "../table-toolbar/_table-toolbar-context"

export function useSize(): Size {

	const
		tableToolbarContext =
			useContext(TableToolbarContext)

	return mapToolbarSizeToButtonSize[tableToolbarContext.size]

}

const
	mapToolbarSizeToButtonSize =
		{
			small: "small",
			large: "large_productive",
		} as const satisfies Record<TableToolbarContext["size"], Size>
