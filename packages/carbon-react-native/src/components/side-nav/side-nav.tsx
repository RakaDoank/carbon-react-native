import {
	SideNavContext,
} from "../../_internal/contexts/side-nav-context"

import {
	Box,
} from "../box"

import type {
	SideNavProps,
} from "./side-nav-props"

export function SideNav({
	role = "navigation",
	...props
}: SideNavProps) {

	return (
		<SideNavContext.Provider value>
			<Box
				{ ...props }
				role={ role }
			/>
		</SideNavContext.Provider>
	)

}
