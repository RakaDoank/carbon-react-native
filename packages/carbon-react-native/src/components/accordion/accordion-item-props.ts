import type {
	ViewProps,
} from "react-native"

import type {
	AccordionHeaderProps,
} from "./accordion-header-props"

import type {
	AccordionItemRef,
} from "./accordion-item-ref"

export interface AccordionItemProps extends ViewProps {
	defaultOpen?: boolean,
	open?: boolean,
	title?: string,
	children?: React.ReactNode,
	onChange?: (open: boolean) => void,
	onPressHeader?: AccordionHeaderProps["onPress"],
	headerProps?: Omit<
		AccordionHeaderProps,
		| "open"
		| "size"
		| "text"
		| "flushAlignment"
		| "onPress"
	>,
	ref?: React.Ref<AccordionItemRef>,
}
