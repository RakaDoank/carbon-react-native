import type {
	ColorLayerLevel,
} from "@audira/carbon-react-native-elements"

import type {
	BoxProps,
} from "../box"

export interface LayerProps extends BoxProps {
	/**
	 * Specify the layer level and override any existing levels based on hierarchy.
	 * @default
	 * ```
	 * level + 1
	 * ```
	 */
	level?: ColorLayerLevel,
	withBackground?: boolean,
}
