import {
	useContext,
} from "react"

import {
	Color,
} from "@audira/carbon-react-native-elements"

import {
	ThemeContext,
} from "../../contexts"

import type {
	TableCellIconProps,
} from "./table-cell-icon-props"

export function TableCellIcon({
	Icon,
	fill,
	ref,
	...props
}: TableCellIconProps) {

	const
		themeContext =
			useContext(ThemeContext)

	return (
		<Icon
			ref={ ref }
			{ ...props }
			width={ 16 }
			height={ 16 }
			fill={ fill || mapFillColor[themeContext.colorScheme] }
		/>
	)

}

const
	mapFillColor =
		{
			gray_10: Color.Token.gray_10.icon_primary,
			gray_100: Color.Token.gray_100.icon_primary,
		} as const satisfies Record<ThemeContext["colorScheme"], string>
