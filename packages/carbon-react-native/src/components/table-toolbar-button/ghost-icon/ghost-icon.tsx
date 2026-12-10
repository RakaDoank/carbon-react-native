import {
	forwardRef,
} from "react"

import {
	GhostIcon as Button,
} from "../../button/ghost-icon/ghost-icon"

import {
	useSize,
} from "../_use-size"

import type {
	GhostIconProps,
} from "./ghost-icon-props"

import type {
	GhostIconRef,
} from "./ghost-icon-ref"

export const GhostIcon = forwardRef<GhostIconRef, GhostIconProps>(
	function GhostIcon(
		{
			size: sizeProp,
			...props
		},
		ref,
	) {

		const
			size =
				useSize()

		return (
			<Button
				ref={ ref }
				{ ...props }
				size={ sizeProp ?? size }
			/>
		)

	},
)
