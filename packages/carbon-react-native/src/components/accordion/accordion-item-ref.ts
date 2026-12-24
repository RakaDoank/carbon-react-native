import type {
	ViewInstance,
} from "react-native"

import type {
	AccordionItemRefBase,
} from "./accordion-item-ref-base"

export interface AccordionItemRef extends ViewInstance, AccordionItemRefBase {
}
