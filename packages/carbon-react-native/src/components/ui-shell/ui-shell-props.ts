import type {
	ScrollViewInstance,
	ScrollViewProps,
} from "react-native"

import type {
	BoxProps,
} from "../box"

import type {
	UIShellRefBase,
} from "./ui-shell-ref-base"

export interface UIShellProps extends Omit<BoxProps, "ref"> {
	header?: React.ReactElement,
	startPanel?: React.ReactElement,
	endPanel?: React.ReactElement,
	panelContainerProps?: Omit<BoxProps, "children">,
	contentContainerProps?: Omit<ScrollViewProps, "children"> & {
		ref?: React.Ref<ScrollViewInstance>,
	},
	ref?: React.Ref<UIShellRefBase>,
}
