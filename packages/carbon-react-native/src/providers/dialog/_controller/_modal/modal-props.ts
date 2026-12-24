import type {
	ViewProps,
} from "react-native"

import type {
	DialogProviderAnimationConfig,
} from "../../dialog-provider-animation-config"

import type {
	ModalRef,
} from "./modal-ref"

export interface ModalProps extends ViewProps {
	animationConfig: Required<DialogProviderAnimationConfig>,
	ref?: React.Ref<ModalRef>,
}
