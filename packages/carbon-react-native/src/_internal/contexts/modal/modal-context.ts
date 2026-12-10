import {
	createContext,
} from "react"

import type {
	ModalProps,
} from "../../../components/modal/modal-props"

import type {
	ModalSize,
} from "../../../components/modal/modal-size"

export interface ModalContext {
	size: ModalSize,
	applyInsets: NonNullable<ModalProps["applyInsets"]>,
	applyInsetsEdges: NonNullable<ModalProps["applyInsetsEdges"]>,
}

export const ModalContext = createContext<ModalContext>({
	size: "medium",
	applyInsets: "in_dialog_and_small_bp",
	applyInsetsEdges: {
		top: true,
		bottom: true,
		left: true,
		right: true,
	},
})
