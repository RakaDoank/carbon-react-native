import {
	GhostIcon as Button,
} from "../../button/ghost-icon/ghost-icon"

import {
	useSize,
} from "../_use-size"

import type {
	GhostIconProps,
} from "./ghost-icon-props"

export function GhostIcon({
	size: sizeProp,
	...props
}: GhostIconProps) {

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
