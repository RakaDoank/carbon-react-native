import {
	useWarning,
} from "../../_status-hooks"

import {
	ActionableVariant,
} from "../../_variants"

import type {
	WarningProps,
} from "./warning-props"

export function Warning({
	color,
	iconProps,
	iconCloseProps,
	titleStyle: titleStyleProp,
	leftBarStyle: leftBarStyleProp,
	style: styleProp,
	...props
}: WarningProps) {

	const {
		Icon,
		iconProps: iconPropsData,
		iconCloseProps: iconClosePropsData,
		titleStyle,
		leftBarStyle,
		style,
	} =
		useWarning({
			color,
			transparentBorderColor: true,
		})

	return (
		<ActionableVariant
			{ ...props }
			color={ color }
			Icon={ Icon }
			iconProps={{
				...iconProps,
				...iconPropsData,
			}}
			iconCloseProps={{
				...iconCloseProps,
				...iconClosePropsData,
			}}
			titleStyle={ [
				titleStyle,
				titleStyleProp,
			] }
			leftBarStyle={ [
				leftBarStyle,
				leftBarStyleProp,
			] }
			style={ [
				style,
				styleProp,
			] }
		/>
	)

}
