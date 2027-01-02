import {
	useState,
} from "react"

import IconClose from "@carbon/icons/svg/32/close.svg"
import IconMenu from "@carbon/icons/svg/32/menu.svg"

import {
	GhostIcon,
	type GhostIconProps,
} from "../button/ghost-icon"

import type {
	UIShellHeaderHamburgerProps,
} from "./ui-shell-header-hamburger-props"

export function UIShellHeaderHamburger({
	defaultHamburger = true,
	hamburger: hamburgerProp,
	onPress,
	...props
}: UIShellHeaderHamburgerProps) {

	const
		[hamburgerSelf, setHamburgerSelf] =
			useState<boolean>(defaultHamburger ?? true),

		hamburger =
			hamburgerProp ?? hamburgerSelf,

		onPress_: NonNullable<GhostIconProps["onPress"]> =
			event => {
				onPress?.(event)
				if(typeof hamburgerProp !== "boolean") {
					setHamburgerSelf(h => !h)
				}
			}

	return (
		<GhostIcon
			{ ...props }
			size="large_expressive"
			Icon={ hamburger ? IconMenu : IconClose }
			onPress={ onPress_ }
		/>
	)

}
