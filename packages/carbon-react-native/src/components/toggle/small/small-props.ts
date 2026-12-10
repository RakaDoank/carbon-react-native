import type {
	BaseProps,
} from "../base/base-props"

export interface SmallProps extends Omit<BaseProps, "switchProps"> {
	switchProps?: Omit<BaseProps["switchProps"], "size">,
}
