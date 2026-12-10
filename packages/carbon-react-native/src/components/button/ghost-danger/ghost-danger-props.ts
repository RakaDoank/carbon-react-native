import type {
	BaseColorProps,
} from "../base-color/base-color-props"

export interface GhostDangerProps extends Omit<
	BaseColorProps,
	| "android_rippleEffectColor"
	| "colorStateStyle"
> {
}
