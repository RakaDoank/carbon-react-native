import {
	Animated,
} from "react-native"

import {
	TableToolbar,
} from "../../table-toolbar/table-toolbar"

import {
	useAnimatedContent,
} from "../_use-animated-content"

import type {
	AnimatedToolbarProps,
} from "./animated-toolbar-props"

export function AnimatedToolbar({
	visible,
	size,
	style,
	...props
}: AnimatedToolbarProps) {

	const
		animatedContent =
			useAnimatedContent({
				visible,
				size,
			})

	return (
		<AnimatedTableToolbar
			{ ...props }
			style={ [
				animatedContent.style,
				style,
			] }
		/>
	)

}

const
	AnimatedTableToolbar =
		Animated.createAnimatedComponent(TableToolbar)
