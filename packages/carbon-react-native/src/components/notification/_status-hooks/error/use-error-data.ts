import type {
	BaseProps,
} from "../../base/base-props"

import type {
	UseBaseData,
} from "../_base/use-base-data"

export interface UseErrorData extends UseBaseData {
	Icon: NonNullable<BaseProps["Icon"]>,
}
