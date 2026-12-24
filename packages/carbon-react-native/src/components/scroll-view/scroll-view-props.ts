import type {
	ScrollViewProps as Props,
} from "react-native"

import type {
	ViewProps as RNWViewProps,
} from "react-native-web"

import type {
	ScrollViewRef,
} from "./scroll-view-ref"

export interface ScrollViewProps extends Props {
	dir?: RNWViewProps["dir"],
	ref?: React.Ref<ScrollViewRef>,
}
