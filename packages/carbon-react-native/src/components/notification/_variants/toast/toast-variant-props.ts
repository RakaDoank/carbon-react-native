import type {
	BaseProps,
} from "../../base/base-props"

import type {
	NotificationColor,
} from "../../notification-color"

import type {
	SubtitleProps,
} from "../../subtitle/subtitle-props"

export interface ToastVariantProps extends Omit<
	BaseProps,
	| "inline"
	| "body"
	| "iconClose"
	| "nodes"
	| "leftContainerStyle"
> {
	color?: NotificationColor,
	Icon: NonNullable<BaseProps["Icon"]>,
	/**
	 * Override timestamp text with this prop
	 */
	timestamp?: string,
	subtitle: React.ReactNode,
	subtitleStyle?: SubtitleProps["style"],
}
