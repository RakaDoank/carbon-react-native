import {
	Base,
} from "../base"

import type {
	DefaultProps,
} from "./default-props"

export function Default({
	switchProps,
	...props
}: DefaultProps) {

	return (
		<Base
			{ ...props }
			switchProps={{
				...switchProps,
				size: "default",
			}}
		/>
	)

}
