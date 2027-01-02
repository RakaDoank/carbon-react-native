import {
	createContext,
} from "react"

import type {
	UIShellStartPanelCollapsableMode,
} from "../../components/ui-shell/ui-shell-start-panel-collapsable-mode"

export interface UIShellContext {
	readonly uiShell: boolean,
	readonly startPanelCollapsbleMode: UIShellStartPanelCollapsableMode,
	startPanelRef: {
		visible: boolean,
	} | null,
	endPanelRef: {
		visible: boolean,
	} | null,
	startPanelVisible(value: boolean): void,
	endPanelVisible(value: boolean): void,
}

/**
 * Tell to the children's UIShell that they are inside of UIShell component
 */
export const UIShellContext = createContext<UIShellContext>({
	uiShell: false,
	startPanelCollapsbleMode: "default",
	startPanelRef: {
		visible: false,
	},
	endPanelRef: {
		visible: false,
	},
	startPanelVisible() {},
	endPanelVisible() {},
})
