import {
	getColorScheme,
} from "../../../helpers/color/get-color-scheme"

let colorScheme = getColorScheme()

export function get() {
	return colorScheme
}

export function set(scheme: typeof colorScheme) {
	colorScheme = scheme
}
