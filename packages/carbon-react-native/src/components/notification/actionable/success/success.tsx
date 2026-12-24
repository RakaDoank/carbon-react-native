import {
	useSuccess,
} from "../../_status-hooks"

import {
	ActionableVariant,
} from "../../_variants"

import type {
	SuccessProps,
} from "./success-props"

export function Success({
	color,
	iconProps,
	iconCloseProps,
	titleStyle: titleStyleProp,
	leftBarStyle: leftBarStyleProp,
	style: styleProp,
	...props
}: SuccessProps) {

	const {
		Icon,
		iconProps: iconPropsData,
		iconCloseProps: iconClosePropsData,
		titleStyle,
		leftBarStyle,
		style,
	} =
		useSuccess({
			color,
			transparentBorderColor: false,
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
