import type {
	ViewProps,
} from "react-native"

import type {
	OverlayRef,
} from "./overlay-ref"

export interface OverlayProps extends ViewProps {
	animationConfig: {
		duration: number,
		useNativeDriver: boolean,
	},
	ref?: React.Ref<OverlayRef>,
}
