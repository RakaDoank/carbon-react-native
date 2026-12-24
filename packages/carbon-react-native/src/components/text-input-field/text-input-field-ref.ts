import type {
	TextInputInstance,
} from "react-native"

import type {
	BoxRef,
} from "../box"

export interface TextInputFieldRef extends BoxRef {
	readonly textInput?: TextInputInstance,
}
