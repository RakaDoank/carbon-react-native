import type {
	ViewInstance,
} from "react-native"

import type {
	OverlayRefBase,
} from "./_overlay-ref-base"

export interface OverlayRef extends ViewInstance, OverlayRefBase {
}
