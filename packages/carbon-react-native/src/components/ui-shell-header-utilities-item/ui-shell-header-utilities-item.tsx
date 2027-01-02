import {
	GhostIcon,
} from "../button/ghost-icon"

import type {
	UIShellHeaderUtilitiesItemProps,
} from "./ui-shell-header-utilities-item-props"

export function UIShellHeaderUtilitiesItem(props: UIShellHeaderUtilitiesItemProps) {

	return (
		<GhostIcon
			{ ...props }
			size="large_expressive"
		/>
	)

}
