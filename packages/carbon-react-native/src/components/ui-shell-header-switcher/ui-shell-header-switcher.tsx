import {
	useCallback,
	useContext,
} from "react"

import IconSwitcher from "@carbon/icons/svg/32/switcher.svg"

import {
	UIShellContext,
} from "../../_internal/contexts/ui-shell-context"

import {
	UIShellHeaderUtilitiesItem,
} from "../ui-shell-header-utilities-item"

import type {
	UIShellHeaderSwitcherProps,
} from "./ui-shell-header-switcher-props"

export function UIShellHeaderSwitcher({
	onPress: onPressProp,
	...props
}: UIShellHeaderSwitcherProps) {

	const uiShellContext = useContext(UIShellContext)

	const onPress: NonNullable<UIShellHeaderSwitcherProps["onPress"]> = useCallback(event => {
		if(uiShellContext.endPanelRef) {
			uiShellContext.endPanelVisible(!uiShellContext.endPanelRef.visible)
		}
		onPressProp?.(event)
	}, [
		uiShellContext,
		onPressProp,
	])

	return (
		<UIShellHeaderUtilitiesItem
			{ ...props }
			Icon={ IconSwitcher }
			onPress={ onPress }
		/>
	)

}
