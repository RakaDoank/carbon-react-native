import {
	useError,
} from "../../_status-hooks"

import {
	ActionableVariant,
} from "../../_variants"

import type {
	ErrorProps,
} from "./error-props"

export function Error({
	color,
	iconProps,
	iconCloseProps,
	titleStyle: titleStyleProp,
	leftBarStyle: leftBarStyleProp,
	style: styleProp,
	...props
}: ErrorProps) {

	const {
		Icon,
		iconProps: iconPropsData,
		iconCloseProps: iconClosePropsData,
		titleStyle,
		leftBarStyle,
		style,
	} =
		useError({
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
