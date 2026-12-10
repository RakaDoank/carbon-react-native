import type {
	BaseProps,
} from "../../base/base-props"

import type {
	UseBaseData,
} from "../_base/use-base-data"

export interface UseSuccessData extends UseBaseData {
	Icon: NonNullable<BaseProps["Icon"]>,
}
