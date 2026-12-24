import * as CarbonStyleSheet from "../../carbon-style-sheet"

import {
	Box,
} from "../box"

import {
	ScrollView,
} from "../scroll-view/scroll-view"

import {
	TableContext,
} from "./_table-context"

import type {
	TableProps,
} from "./table-props"

export function Table({
	rowSize = "large",
	header,
	footer,
	horizontalScrollViewProps,
	verticalScrollViewProps,
	children,
	...props
}: TableProps) {

	return (
		<TableContext.Provider
			value={{
				rowSize,
			}}
		>
			<Box
				{ ...props }
			>
				{ header }

				<ScrollView
					{ ...horizontalScrollViewProps }
					horizontal={ horizontalScrollViewProps?.horizontal ?? true }
					nestedScrollEnabled={ horizontalScrollViewProps?.nestedScrollEnabled ?? true }
					contentContainerStyle={ [
						CarbonStyleSheet.g.grow,
						horizontalScrollViewProps?.contentContainerStyle,
					] }
				>
					<ScrollView
						{ ...verticalScrollViewProps }
						style={ [
							CarbonStyleSheet.g.flex_auto,
							verticalScrollViewProps?.style,
						] }
						role="table"
					>
						{ children }
					</ScrollView>
				</ScrollView>

				{ footer }
			</Box>
		</TableContext.Provider>
	)

}
