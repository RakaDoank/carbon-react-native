import {
	createContext,
} from "react"

import type {
	CollapsibleProps,
} from "../collapsible"

import type {
	AccordionHeaderProps,
} from "./accordion-header-props"

export interface Context {
	size?: AccordionHeaderProps["size"],
	flushAlignment?: AccordionHeaderProps["flushAlignment"],
	collapsibleContentContainerStyle?: NonNullable<CollapsibleProps["contentContainerProps"]>["style"],
}

export const Context = createContext<Context>({
})
