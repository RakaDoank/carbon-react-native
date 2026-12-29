import {
	useContext,
	useEffect,
	useRef,
} from "react"

import {
	Animated,
	Easing,
	StyleSheet,
} from "react-native"

import {
	Motion,
} from "@audira/carbon-react-native-elements"

import {
	UIShellContext,
} from "../../_internal/contexts"

import {
	UIShellPanel,
} from "../ui-shell-panel"

import type {
	UIShellEndPanelProps,
} from "./ui-shell-end-panel-props"

export function UIShellEndPanel({
	style,
	...props
}: UIShellEndPanelProps) {

	const
		uiShellContext =
			useContext(UIShellContext),

		/**
		 * 0 = Hidden
		 * 1 = Visible
		 */
		animatedValue =
			useRef({
				value: new Animated.Value(0),
				valueRef: 0,
			}),

		endPanelRef =
			useRef<typeof uiShellContext["endPanelRef"]>(
				Object.defineProperty(
					{} as typeof uiShellContext["endPanelRef"],
					"visible",
					// eslint-disable-next-line react-hooks/refs
					{
						get() {
							return !!animatedValue.current.valueRef
						},
						set(value: boolean) {
							animatedValue.current.valueRef = value ? 1 : 0
							Animated
								.timing(
									animatedValue.current.value,
									{
										toValue: animatedValue.current.valueRef,
										easing: Easing.bezier(
											Motion.Easing.exit.productive.x1,
											Motion.Easing.exit.productive.y1,
											Motion.Easing.exit.productive.x2,
											Motion.Easing.exit.productive.y2,
										),
										duration: Motion.Duration.fast_02,
										useNativeDriver: true,
									},
								)
								.start()
						},
						configurable: true,
					},
				),
			)

	// eslint-disable-next-line react-hooks/immutability
	useEffect(() => {
		if(uiShellContext.uiShell) {
			// eslint-disable-next-line react-hooks/immutability
			uiShellContext.endPanelRef = endPanelRef.current
		}
		return () => {
			uiShellContext.endPanelRef = null
		}
	}, [
		uiShellContext,
	])

	return (
		<UIShellPanel
			{ ...props }
			style={ [
				uiShellContext.uiShell
					? styleSheet.uiShellEndPanel
					: undefined,
				styleSheet.uiShellEndPanel,
				{
					transform: [{
						// eslint-disable-next-line react-hooks/refs
						translateX: animatedValue.current.value.interpolate({
							inputRange: [0, 1],
							outputRange: [256, 0],
						}),
					}],
				},
				style,
			] }
		/>
	)

}

const styleSheet = StyleSheet.create({
	uiShellEndPanel: {
		right: 0,
	},
})
