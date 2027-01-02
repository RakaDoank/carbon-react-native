import {
	useContext,
} from "react"

import {
	GlobalConfigContext,
} from "../_internal/contexts/global-config"

export function useDirection(dirProp?: "ltr" | "rtl") {

	const
		globalConfigContext =
			useContext(GlobalConfigContext),

		dir =
			dirProp ??
			globalConfigContext.rtl ? "rtl" : "ltr"

	return dir

}
