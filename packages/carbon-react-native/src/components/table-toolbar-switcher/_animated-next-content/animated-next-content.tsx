import {
	Animated,
} from "react-native"

import {
	useAnimatedContent,
} from "../_use-animated-content"

import type {
	AnimatedNextContentProps,
} from "./animated-next-content-props"

export function AnimatedNextContent({
	visible,
	style,
	...props
}: AnimatedNextContentProps) {

	const
		animatedContent =
			useAnimatedContent({ visible })

	return (
		<Animated.View
			{ ...props }
			style={ [
				animatedContent.style,
				style,
			] }
		/>
	)

}
