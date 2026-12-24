import type {
	EasingFunction,
	PressableProps,
	StyleProp,
	ViewStyle,
} from "react-native"

import type {
	ViewProps as RNWViewProps,
} from "react-native-web"

import type {
	SwitchRef,
} from "./switch-ref"

import type {
	SwitchSize,
} from "./switch-size"

import type {
	SwitchState,
} from "./switch-state"

export interface SwitchProps extends Omit<PressableProps, "children"> {
	/**
	 * @default 'default'
	 */
	size?: SwitchSize,
	/**
	 * @default 'normal'
	 */
	state?: SwitchState,
	/**
	 * Control `value` prop
	 */
	defaultValue?: boolean,
	value?: boolean,
	trackColor?: Record<"false" | "true", string>,
	thumbColor?: Record<"false" | "true", string>,
	motion?: Record<"false" | "true", {
		duration: number,
		easing?: EasingFunction,
	}>,
	onChange?: (value: boolean) => void,
	style?: StyleProp<ViewStyle>,
	dir?: RNWViewProps["dir"],
	ref?: React.Ref<SwitchRef>,
}
