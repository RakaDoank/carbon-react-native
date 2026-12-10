import type {
	BaseProps,
} from "../../base/base-props"

import type {
	NotificationColor,
} from "../../notification-color"

import type {
	SubtitleProps,
} from "../../subtitle/subtitle-props"

export interface CalloutVariantProps extends Omit<
	BaseProps,
	| "body"
	| "iconClose"
	| "nodes"
	| "leftContainerStyle"
> {
	color?: NotificationColor,
	Icon: NonNullable<BaseProps["Icon"]>,
	subtitle: React.ReactNode,
	subtitleStyle?: SubtitleProps["style"],
}
