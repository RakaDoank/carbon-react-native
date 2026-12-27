import {
	BreakpointProvider,
	GlobalConfigProvider,
} from "../_internal/providers"

import {
	ThemeProvider,
} from "../providers/theme"

import type {
	CarbonReactNativeProps,
} from "./carbon-react-native-props"

export function CarbonReactNative({
	// +++ GlobalConfigProviderProps +++
	android_buttonRippleEffect,
	notificationColor,
	toastDuration,
	rtl,
	// --- GlobalConfigProviderProps ---
	// +++ ThemeProviderProps +++
	colorScheme,
	// --- ThemeProviderProps ---
	children,
}: CarbonReactNativeProps) {

	return (
		<GlobalConfigProvider
			android_buttonRippleEffect={ android_buttonRippleEffect }
			notificationColor={ notificationColor }
			toastDuration={ toastDuration }
			rtl={ rtl }
		>
			<ThemeProvider
				colorScheme={ colorScheme }
			>
				<BreakpointProvider>
					{ children }
				</BreakpointProvider>
			</ThemeProvider>
		</GlobalConfigProvider>
	)

}
