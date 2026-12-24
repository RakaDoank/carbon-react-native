import type {
	ViewProps,
} from "react-native"

import type {
	ViewProps as RNWViewProps,
} from "react-native-web"

import type {
	BoxRef,
} from "./box-ref"

export interface BoxProps extends ViewProps {
	dir?: RNWViewProps["dir"],
	ref?: React.Ref<BoxRef>,
}
