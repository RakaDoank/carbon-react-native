import {
	VariantContextProvider,
} from "../../_variant-context-provider"

import {
	Base,
} from "../../base"

import {
	Subtitle,
} from "../../subtitle"

import {
	ButtonTertiary,
} from "../_button-tertiary"

import type {
	ActionableVariantProps,
} from "./actionable-variant-props"

export function ActionableVariant({
	color,
	Icon,
	subtitle,
	subtitleStyle,
	buttonProps,
	...props
}: ActionableVariantProps) {

	return (
		<VariantContextProvider color={ color }>
			<Base
				{ ...props }
				Icon={ Icon }
				iconClose
				body={
					subtitle && (typeof subtitle === "string" || typeof subtitle === "number") ? (
						<Subtitle style={ subtitleStyle }>
							{ subtitle }
						</Subtitle>
					) : subtitle
				}
				nodes={{
					beforeContentContainerEnd: buttonProps ? (
						<ButtonTertiary
							{ ...buttonProps }
						/>
					) : undefined,
				}}
			/>
		</VariantContextProvider>
	)

}
