import type {
	ToastProviderRef,
} from "./toast-provider-ref"

export interface ToastProviderProps {
	children?: React.ReactNode,
	ref?: React.Ref<ToastProviderRef>,
}
