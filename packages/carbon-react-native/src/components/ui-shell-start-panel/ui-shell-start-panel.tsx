import {
	useContext,
	useEffect,
	useRef,
} from "react"

import {
	Animated,
	Dimensions,
	Easing,
	StyleSheet,
} from "react-native"

import {
	Breakpoint,
	Motion,
} from "@audira/carbon-react-native-elements"

import {
	UIShellContext,
} from "../../_internal/contexts"

import {
	UIShellPanel,
} from "../ui-shell-panel"

import type {
	UIShellStartPanelProps,
} from "./ui-shell-start-panel-props"

export function UIShellStartPanel({
	style,
	...props
}: UIShellStartPanelProps) {

	const
		uiShellContext =
			useContext(UIShellContext),

		/**
		 * 0 = Hidden
		 * 1 = Visible
		 */
		animatedValue =
			useRef(uiShellContext.startPanelCollapsbleMode == "always_collapsable" || uiShellContext.startPanelCollapsbleMode == "manual" ? {
				value: new Animated.Value(0),
				valueRef: 0,
			} : {
				value: new Animated.Value(
					Dimensions.get("window").width < Breakpoint.large.value.px
						? 0
						: 1,
				),
				valueRef: Dimensions.get("window").width < Breakpoint.large.value.px
					? 0
					: 1,
			}),

		startPanelRef =
			useRef<typeof uiShellContext["startPanelRef"]>(
				Object.defineProperty(
					{} as typeof uiShellContext["startPanelRef"],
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
			uiShellContext.startPanelRef = startPanelRef.current
		}
		return () => {
			uiShellContext.startPanelRef = null
		}
	}, [
		uiShellContext,
	])

	return (
		<UIShellPanel
			{ ...props }
			style={ [
				uiShellContext.uiShell
					? styleSheet.uiShellStartPanel
					: undefined,
				{
					transform: [{
						// eslint-disable-next-line react-hooks/refs
						translateX: animatedValue.current.value.interpolate({
							inputRange: [0, 1],
							outputRange: [-256, 0],
						}),
					}],
				},
				style,
			] }
		/>
	)

}

const styleSheet = StyleSheet.create({
	uiShellStartPanel: {
		left: 0,
		zIndex: 1,
	},
})
