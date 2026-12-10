import type {
	DialogProviderProps,
} from "../dialog-provider-props"

export interface ControllerProps extends Omit<
	DialogProviderProps,
	| "animationConfig"
	| "children"
	| "defaultLazy"
> {
	animationConfig: Required<NonNullable<DialogProviderProps["animationConfig"]>>,
	onEmpty: () => void,
}
