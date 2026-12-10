import type {
	BaseProps,
} from "../../base"

import type {
	NotificationColor,
} from "../../notification-color"

import type {
	SubtitleProps,
} from "../../subtitle/subtitle-props"

import type {
	ButtonTertiaryProps,
} from "../_button-tertiary"

export interface ActionableVariantProps extends Omit<
	BaseProps,
	| "body"
	| "iconClose"
	| "nodes"
	| "leftContainerStyle"
> {
	color?: NotificationColor,
	Icon: NonNullable<BaseProps["Icon"]>,
	/**
	 * Fill the button prop to render an button action in the notification component  
	 * Props are similar like you're calling an button component `<Button.Ghost text="button"/>`, just without the JSX
	 * @example
	 * <Notification.Actionable.Informational
	 * 	title="Title goes here"
	 * 	subtitle="Subtitle goes here"
	 * 	buttonProps={{
	 * 		text: 'Action',
	 * 		onPress: event => {
	 * 			// your function
	 * 		},
	 * 	}}
	 * />
	 */
	buttonProps?: Omit<ButtonTertiaryProps, "color">,
	subtitle: React.ReactNode,
	subtitleStyle?: SubtitleProps["style"],
}
