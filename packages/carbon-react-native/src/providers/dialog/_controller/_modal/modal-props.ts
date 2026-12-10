import type {
	ViewProps,
} from "react-native"

import type {
	DialogProviderAnimationConfig,
} from "../../dialog-provider-animation-config"

export interface ModalProps extends ViewProps {
	animationConfig: Required<DialogProviderAnimationConfig>,
}
