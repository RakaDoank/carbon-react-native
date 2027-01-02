import type {
	ScrollViewInstance,
	ScrollViewProps,
} from "react-native"

import type {
	BoxProps,
} from "../box"

import type {
	UIShellRef,
} from "./ui-shell-ref"

import type {
	UIShellStartPanelCollapsableMode,
} from "./ui-shell-start-panel-collapsable-mode"

export interface UIShellProps extends Omit<BoxProps, "ref"> {
	header?: React.ReactElement,
	startPanel?: React.ReactElement,
	/**
	 * Determine the default behaviour of start panel collapsable. Keep it mind, this prop is not reactive.
	 * It is intentional for not relying on React `useState` which may cause heavy rerender since UIShell component
	 * needs to be rendered at the highest tree-level.
	 * 
	 * - `default`  
	 * The start panel will be visible, and hidden automatically on breakpoint less than "large" with the
	 * hamburger button as a toggler rendered automatically which UIShellHeaderHamburger inside of UIShellHeader.
	 * You still need to render a UIShellHeader at `header` prop to show the hamburger button.
	 * 
	 * - `always_collapsable`  
	 * The start panel will be hidden first, with the hamburger button rendered automatically which UIShellHeaderHamburger inside of UIShellHeader.
	 * You still need to render a UIShellHeader at `header` prop to show the hamburger button.
	 * 
	 * - `manual`  
	 * You are responsible for the start panel collapsable mode.
	 * To show or hide the start panel, assign the `.startPanelVisible` property to the UIShell's ref.
	 * You can still use the UIShellHeaderHamburger component and provide your own handler.
	 * 
	 * @default auto
	 */
	defaultStartPanelCollapsableMode?: UIShellStartPanelCollapsableMode,
	endPanel?: React.ReactElement,
	panelContainerProps?: Omit<BoxProps, "children">,
	contentContainerProps?: Omit<ScrollViewProps, "children"> & {
		ref?: React.Ref<ScrollViewInstance>,
	},
	ref?: React.Ref<UIShellRef>,
}
