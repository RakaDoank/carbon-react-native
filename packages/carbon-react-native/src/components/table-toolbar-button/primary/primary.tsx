import {
	Primary as Button,
} from "../../button/primary/primary"

import {
	useSize,
} from "../_use-size"

import type {
	PrimaryProps,
} from "./primary-props"

export function Primary({
	size: sizeProp,
	...props
}: PrimaryProps) {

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
