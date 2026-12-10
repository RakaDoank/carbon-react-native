import type {
	CalloutVariantProps,
} from "../../_variants/callout/callout-variant-props"

export interface SuccessProps extends Omit<CalloutVariantProps, "Icon"> {
	iconProps?: Omit<
		NonNullable<CalloutVariantProps["iconProps"]>,
		| "color"
	>,
	iconCloseProps?: Omit<
		NonNullable<CalloutVariantProps["iconCloseProps"]>,
		| "color"
	>,
}
