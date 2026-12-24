import {
	useContext,
} from "react"

import {
	ScrollView as ReactNativeScrollView,
} from "react-native"

import {
	GlobalConfigContext,
} from "../../_internal/contexts"

import * as CarbonStyleSheet from "../../carbon-style-sheet"

import type {
	ScrollViewProps,
} from "./scroll-view-props"

/**
 * This component is a basic React Native `ScrollView` to solve
 * RTL support for component level.
 * 
 * You may use this if your app provides custom localization options.
 */
export function ScrollView({
	dir: dirProp,
	style,
	contentContainerStyle,
	...props
}: ScrollViewProps) {

	const
		globalConfigContext =
			useContext(GlobalConfigContext),

		dir =
			dirProp ??
			globalConfigContext.rtl ? "rtl" : "ltr"

	return (
		<ReactNativeScrollView
			{ ...props }
			// @ts-expect-error HTML
			dir={ dir }
			style={ [
				dir == "rtl" ? CarbonStyleSheet.g.rtl : undefined,
				style,
			] }
			contentContainerStyle={ [
				dir == "rtl" ? CarbonStyleSheet.g.rtl : undefined,
				contentContainerStyle,
			] }
		/>
	)

}
