import type {
	BaseColorProps,
} from "../base-color/base-color-props"

export interface SecondaryProps extends Omit<
	BaseColorProps,
	| "android_rippleEffectColor"
	| "colorStateStyle"
	| "iconContainerStyle"
> {
}

