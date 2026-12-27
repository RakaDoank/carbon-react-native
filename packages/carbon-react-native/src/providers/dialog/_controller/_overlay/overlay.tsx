import {
	useEffect,
	useImperativeHandle,
	useRef,
} from "react"

import {
	Animated,
	type ViewInstance,
} from "react-native"

import * as CarbonStyleSheet from "../../../../carbon-style-sheet"

import type {
	OverlayRefBase,
} from "./_overlay-ref-base"

import type {
	OverlayProps,
} from "./overlay-props"

export function Overlay({
	// type,
	animationConfig,
	style,
	ref,
	...props
}: OverlayProps) {

	CarbonStyleSheet.use(styleSheet)

	const
		viewRef =
			useRef<ViewInstance>(null),

		opacityRef =
			useRef(0),

		/**
		 * 0 = unmounted
		 * 1 = mounted
		 */
		opacity =
			useRef(new Animated.Value(0))

	useEffect(() => {
		if(opacityRef.current == 0) {
			opacityRef.current = 1
			Animated
				.timing(
					opacity.current,
					{
						toValue: 1,
						duration: animationConfig.duration,
						useNativeDriver: animationConfig.useNativeDriver,
					},
				)
				.start()
		}
	}, [
		animationConfig,
		opacity,
	])

	useImperativeHandle(ref, () => {
		return Object.assign<ViewInstance, OverlayRefBase>(
			viewRef.current ?? {} as ViewInstance,
			{
				animateUnmount() {
					return new Promise(resolve => {
						opacityRef.current = 0
						Animated
							.timing(
								opacity.current,
								{
									toValue: 0,
									duration: animationConfig.duration,
									useNativeDriver: animationConfig.useNativeDriver,
								},
							)
							.start(({ finished }) => {
								if(finished) {
									resolve()
								}
							})
					})
				},
			},
		)
	}, [
		animationConfig,
		opacity,
	])

	return (
		<Animated.View
			ref={ viewRef }
			{ ...props }
			style={ [
				styleSheet.overlay,
				{
					// eslint-disable-next-line react-hooks/refs
					opacity: opacity.current,
				},
				style,
			] }
		/>
	)

}

const
	styleSheet =
		CarbonStyleSheet.create({
			overlay: {
				backgroundColor: CarbonStyleSheet.color.overlay,
				position: "absolute",
				top: 0,
				right: 0,
				bottom: 0,
				left: 0,
				overflow: "hidden",
			},
		})
