import type {
	BaseColorProps,
} from "../base-color/base-color-props"

export interface TertiaryDangerProps extends Omit<
	BaseColorProps,
	| "android_rippleEffectColor"
	| "colorStateStyle"
	| "iconContainerStyle"
> {
}

