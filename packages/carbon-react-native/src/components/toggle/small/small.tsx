import {
	Base,
} from "../base"

import type {
	SmallProps,
} from "./small-props"

export function Small({
	switchProps,
	...props
}: SmallProps) {

	return (
		<Base
			{ ...props }
			switchProps={{
				...switchProps,
				size: "small",
			}}
		/>
	)

}
