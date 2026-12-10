import type {
	SvgProps,
} from "react-native-svg"

import type {
	LoadingType,
} from "./loading-type"

export interface LoadingProps extends SvgProps {
	/**
	 * @default 'large'
	 */
	type?: LoadingType,
}
