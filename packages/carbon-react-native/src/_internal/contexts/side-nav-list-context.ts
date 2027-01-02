import {
	createContext,
} from "react"

export interface SideNavListContext {
	level: 0 | 1 | 2,
	expanded: boolean,
}

export const SideNavListContext = createContext<SideNavListContext>({
	level: 0,
	expanded: false,
})
