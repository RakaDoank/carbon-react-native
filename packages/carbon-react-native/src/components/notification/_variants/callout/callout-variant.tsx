import {
	VariantContextProvider,
} from "../../_variant-context-provider"

import {
	Base,
} from "../../base"

import {
	Subtitle,
} from "../../subtitle"

import type {
	CalloutVariantProps,
} from "./callout-variant-props"

export function CalloutVariant({
	color,
	Icon,
	subtitle,
	subtitleStyle,
	...props
}: CalloutVariantProps) {

	return (
		<VariantContextProvider color={ color }>
			<Base
				{ ...props }
				Icon={ Icon }
				iconClose={ false }
				body={
					subtitle && (typeof subtitle === "string" || typeof subtitle === "number") ? (
						<Subtitle style={ subtitleStyle }>
							{ subtitle }
						</Subtitle>
					) : subtitle
				}
				nodes={ undefined }
			/>
		</VariantContextProvider>
	)

}
