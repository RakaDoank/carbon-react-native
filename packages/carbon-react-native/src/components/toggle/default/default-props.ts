import type {
	BaseProps,
} from "../base/base-props"

export interface DefaultProps extends Omit<BaseProps, "switchProps"> {
	label: string,
	actionText: string,
	switchProps?: Omit<BaseProps["switchProps"], "size">,
}
