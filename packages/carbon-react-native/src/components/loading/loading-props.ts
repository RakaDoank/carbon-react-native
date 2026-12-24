import type {
	SvgProps,
} from "react-native-svg"

import type {
	LoadingRef,
} from "./loading-ref"

import type {
	LoadingType,
} from "./loading-type"

export interface LoadingProps extends SvgProps {
	/**
	 * @default 'large'
	 */
	type?: LoadingType,
	ref?: React.Ref<LoadingRef>,
}
