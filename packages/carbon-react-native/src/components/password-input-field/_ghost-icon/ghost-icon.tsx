import {
	StyleSheet,
} from "react-native"

import IconViewOff from "@carbon/icons/svg/32/view--off.svg"
import IconView from "@carbon/icons/svg/32/view.svg"

import * as CarbonStyleSheet from "../../../carbon-style-sheet"

import {
	GhostIcon as ButtonGhostIcon,
	type GhostIconProps as ButtonGhostIconProps,
} from "../../button/ghost-icon"

import type {
	GhostIconProps,
} from "./ghost-icon-props"

export function GhostIcon({
	inputSize,
	secureTextEntry,
	style,
	...props
}: GhostIconProps) {

	return (
		<ButtonGhostIcon
			{ ...props }
			size={ mapInputSizeToButtonSize[inputSize] }
			Icon={ secureTextEntry ? IconView : IconViewOff }
			style={ [
				CarbonStyleSheet.g.absolute,
				styleSheet.ghostIcon,
				style,
			] }
		/>
	)

}

const
	styleSheet =
		StyleSheet.create({
			ghostIcon: {
				top: 0,
				end: 0,
			},
		}),

	mapInputSizeToButtonSize: Record<GhostIconProps["inputSize"], ButtonGhostIconProps["size"]> =
		{
			small: "small",
			medium: "medium",
			large: "large_productive",
		}
