import {
	useContext,
} from "react"

import {
	StyleSheet,
} from "react-native"

import type {
	ColorLayerLevel,
} from "@audira/carbon-react-native-elements"

import {
	SideNavListContext,
} from "../../_internal/contexts/side-nav-list-context"

import * as CarbonStyleSheet from "../../carbon-style-sheet"

import {
	Box,
} from "../box"

import {
	LayerContext,
} from "../layer/layer-context"

import type {
	SideNavListDividerProps,
} from "./side-nav-list-divider-props"

/**
 * SideNavListDivider can be used for a separator between SideNavList(s)
 * and also for a separator between list items.
 */
export function SideNavListDivider({
	role = "separator",
	style,
	...props
}: SideNavListDividerProps) {

	CarbonStyleSheet.use(borderBottomColorStyle)

	const
		layer =
			useContext(LayerContext),

		sideNavListContext =
			useContext(SideNavListContext)

	return (
		<Box
			{ ...props }
			role={ role }
			style={ [
				CarbonStyleSheet.g.grow,
				CarbonStyleSheet.g.mx_05,
				sideNavListContext.level == 0
					? CarbonStyleSheet.g.mt_05
					: [CarbonStyleSheet.g.mt_03, CarbonStyleSheet.g.mb_03],
				styleSheet.sideNavListDivider,
				borderBottomColorStyle[`level_${layer}`],
				style,
			] }
		/>
	)

}

const
	styleSheet =
		StyleSheet.create({
			sideNavListDivider: {
				borderBottomWidth: 1,
			},
		}),

	borderBottomColorStyle =
		CarbonStyleSheet.create<Record<`level_${ColorLayerLevel}`, {
			borderBottomColor: string,
		}>>({
			level_1: {
				borderBottomColor: CarbonStyleSheet.color.border_subtle_01,
			},
			level_2: {
				borderBottomColor: CarbonStyleSheet.color.border_subtle_02,
			},
			level_3: {
				borderBottomColor: CarbonStyleSheet.color.border_subtle_03,
			},
		})
