import {
	createContext,
} from "react"

export interface SideNavListItemContext {
	sideNavListItem: boolean,
	parentHasIcon: boolean,
}

export const SideNavListItemContext = createContext<SideNavListItemContext>({
	sideNavListItem: false,
	parentHasIcon: false,
})
