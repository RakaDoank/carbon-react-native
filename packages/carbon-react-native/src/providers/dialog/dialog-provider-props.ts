import type {
	ModalProps,
} from "./_controller/_modal/modal-props"

import type {
	OverlayProps,
} from "./_controller/_overlay/overlay-props"

import type {
	DialogProviderAnimationConfig,
} from "./dialog-provider-animation-config"

import type {
	DialogProviderRef,
} from "./dialog-provider-ref"

export interface DialogProviderProps {
	overlayProps?: Omit<OverlayProps, "animationConfig">,
	/**
	 * @default DialogAnimationConfigs.CarbonReact
	 */
	animationConfig?: DialogProviderAnimationConfig,
	modalProps?: Omit<ModalProps, "animationConfig">,
	children?: React.ReactNode,
	/**
	 * User can touch/click any area in the overlay to dismiss the dialog
	 * 
	 * `overlayTouchDismiss` boolean value in the `.show` method parameter will takes precedence
	 * @default 'false'
	 */
	overlayTouchDismiss?: boolean,
	ref?: React.Ref<DialogProviderRef>,
}
