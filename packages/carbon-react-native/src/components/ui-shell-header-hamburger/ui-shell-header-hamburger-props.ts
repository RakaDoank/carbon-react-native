import type {
	GhostIconProps,
} from "../button/ghost-icon"

export interface UIShellHeaderHamburgerProps extends Omit<GhostIconProps, "Icon" | "size"> {
	/**
	 * @default true
	 */
	defaultHamburger?: boolean,
	hamburger?: boolean,
}
