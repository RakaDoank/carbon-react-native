import type {
	ViewProps,
} from "react-native"

import type {
	ComponentWrapperRef,
} from "./component-wrapper-ref"

export interface ComponentWrapperProps extends ViewProps {
	onShiftedX?: () => void,
	onShiftedY?: () => void,
	ref?: React.Ref<ComponentWrapperRef>,
}
