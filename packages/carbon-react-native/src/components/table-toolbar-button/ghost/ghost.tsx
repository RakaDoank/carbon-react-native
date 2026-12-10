import {
	forwardRef,
} from "react"

import {
	Ghost as Button,
} from "../../button/ghost/ghost"

import {
	useSize,
} from "../_use-size"

import type {
	GhostProps,
} from "./ghost-props"

import type {
	GhostRef,
} from "./ghost-ref"

export const Ghost = forwardRef<GhostRef, GhostProps>(
	function Ghost(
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
