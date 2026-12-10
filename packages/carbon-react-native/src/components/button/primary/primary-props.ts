import type {
	BaseColorProps,
} from "../base-color/base-color-props"

export interface PrimaryProps extends Omit<
	BaseColorProps,
	| "android_rippleEffectColor"
	| "colorStateStyle"
	| "iconContainerStyle"
> {
}
