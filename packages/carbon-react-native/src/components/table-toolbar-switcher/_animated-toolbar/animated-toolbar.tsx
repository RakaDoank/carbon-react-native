import {
	forwardRef,
} from "react"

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

import type {
	AnimatedToolbarRef,
} from "./animated-toolbar-ref"

export const AnimatedToolbar = forwardRef<AnimatedToolbarRef, AnimatedToolbarProps>(
	function AnimatedToolbar(
		{
			visible,
			size,
			style,
			...props
		},
		ref,
	) {

		const
			animatedContent =
				useAnimatedContent({
					visible,
					size,
				})

		return (
			<AnimatedTableToolbar
				ref={ ref }
				{ ...props }
				style={ [
					animatedContent.style,
					style,
				] }
			/>
		)

	},
)

const
	AnimatedTableToolbar =
		Animated.createAnimatedComponent(TableToolbar)
