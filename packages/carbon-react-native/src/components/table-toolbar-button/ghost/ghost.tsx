import {
	Ghost as Button,
} from "../../button/ghost/ghost"

import {
	useSize,
} from "../_use-size"

import type {
	GhostProps,
} from "./ghost-props"

export function Ghost({
	size: sizeProp,
	...props
}: GhostProps) {

	const
		size =
			useSize()

	return (
		<Button
			{ ...props }
			size={ sizeProp ?? size }
		/>
	)

}
