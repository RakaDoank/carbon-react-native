import type {
	BaseColorProps,
} from "../base-color/base-color-props"

export interface TertiaryProps extends Omit<
	BaseColorProps,
	| "android_rippleEffectColor"
	| "colorStateStyle"
	| "iconContainerStyle"
> {
}

