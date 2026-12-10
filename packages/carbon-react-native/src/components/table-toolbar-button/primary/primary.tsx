import {
	forwardRef,
} from "react"

import {
	Primary as Button,
} from "../../button/primary/primary"

import {
	useSize,
} from "../_use-size"

import type {
	PrimaryProps,
} from "./primary-props"

import type {
	PrimaryRef,
} from "./primary-ref"

export const Primary = forwardRef<PrimaryRef, PrimaryProps>(
	function Primary(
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
