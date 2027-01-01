import type {
	BaseColorProps as ButtonBaseColorProps,
} from "../button/base-color"

export interface UIShellHeaderNavItemProps extends Omit<ButtonBaseColorProps, "colorStateStyle" | "size" | "android_rippleEffectColor" | "nodes"> {
	nodes?: Omit<NonNullable<ButtonBaseColorProps["nodes"]>, "prepend">,
	selected?: boolean,
}
