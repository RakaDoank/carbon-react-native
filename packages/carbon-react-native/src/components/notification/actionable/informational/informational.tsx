import {
	useInformational,
} from "../../_status-hooks"

import {
	ActionableVariant,
} from "../../_variants"

import type {
	InformationalProps,
} from "./informational-props"

export function Informational({
	color,
	iconProps,
	iconCloseProps,
	titleStyle: titleStyleProp,
	leftBarStyle: leftBarStyleProp,
	style: styleProp,
	...props
}: InformationalProps) {

	const {
		Icon,
		iconProps: iconPropsData,
		iconCloseProps: iconClosePropsData,
		titleStyle,
		leftBarStyle,
		style,
	} =
		useInformational({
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
