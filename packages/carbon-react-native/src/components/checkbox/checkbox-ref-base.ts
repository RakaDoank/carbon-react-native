import type {
	CheckboxInputRefBase,
} from "../checkbox-input/checkbox-input-ref-base"

export interface CheckboxRefBase extends CheckboxInputRefBase {
	checked: CheckboxInputRefBase["checked"],
}
