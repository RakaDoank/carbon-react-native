import type {
	BaseColorProps,
} from "../base-color/base-color-props"

export interface PrimaryDangerProps extends Omit<
	BaseColorProps,
	| "android_rippleEffectColor"
	| "colorStateStyle"
	| "iconContainerStyle"
> {
}

