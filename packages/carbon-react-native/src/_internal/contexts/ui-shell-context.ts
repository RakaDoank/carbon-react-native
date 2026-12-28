import {
	createContext,
} from "react"

export interface UIShellContext {
	readonly uiShell: boolean,
	startPanelRef: {
		visible: boolean,
	} | null,
	endPanelRef: {
		visible: boolean,
	} | null,
}

/**
 * Tell to the children's UIShell that they are inside of UIShell component
 */
export const UIShellContext = createContext<UIShellContext>({
	uiShell: false,
	startPanelRef: {
		visible: false,
	},
	endPanelRef: {
		visible: false,
	},
})
