import {
	useContext,
} from "react"

import {
	SideNavListContext,
} from "../../_internal/contexts/side-nav-list-context"

import * as CarbonStyleSheet from "../../carbon-style-sheet"

import {
	Box,
} from "../box"

import type {
	SideNavListProps,
} from "./side-nav-list-props"

export function SideNavList({
	role = "list",
	style,
	...props
}: SideNavListProps) {

	const
		sideNavListContext =
			useContext(SideNavListContext),

		level =
			sideNavListContext.level + 1

	if(level < 0 || level > 2) {
		throw new Error("SideNavList component can only able be nested once")
	}

	return (
		<SideNavListContext.Provider
			value={{
				level: level as 1 | 2,
				expanded: false,
			}}
		>
			<Box
				{ ...props }
				role={ role }
				style={ [
					level == 1
						? CarbonStyleSheet.g.pt_05
						: undefined,
					style,
				] }
			/>
		</SideNavListContext.Provider>
	)

}
