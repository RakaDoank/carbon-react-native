import type {
	InlineLoadingProps,
} from "../../inline-loading/inline-loading-props"

import type {
	BaseColorProps,
} from "../base-color/base-color-props"

export interface GhostIconProps extends Omit<
	BaseColorProps,
	| "android_rippleEffectColor"
	| "colorStateStyle"
	| "text"
	| "inlineLoadingProps"
> {
	inlineLoadingProps?: Omit<InlineLoadingProps, "text">,
}
