import {
	View,
} from "react-native"

import * as CarbonStyleSheet from "../../carbon-style-sheet"

import {
	useDirection,
} from "../../hooks/use-direction"

import type {
	BoxProps,
} from "./box-props"

/**
 * This component is a basic React Native `View` to solve
 * RTL support for component level.
 * 
 * You may use this if your app provides custom localization options.
 */
export function Box({
	dir: dirProp,
	style,
	ref,
	...props
}: BoxProps) {

	const dir = useDirection(dirProp)

	return (
		<View
			ref={ ref }
			{ ...props }
			// @ts-expect-error HTML attribute
			dir={ dir }
			style={ [
				dir === "rtl" ? CarbonStyleSheet.g.rtl : undefined,
				style,
			] }
		/>
	)

}
