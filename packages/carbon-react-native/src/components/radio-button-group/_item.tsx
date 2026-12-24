import {
	useCallback,
	useContext,
	useImperativeHandle,
	useRef,
} from "react"

import {
	RadioButton,
	type RadioButtonProps,
	type RadioButtonRef,
} from "../radio-button"

import {
	ItemContext,
} from "./_item-context"

import type {
	RadioButtonGroupItemProps,
} from "./radio-button-group-item-props"

export function Item({
	value: valueProp,
	onPress,
	ref: forwardedRef,
	...props
}: RadioButtonGroupItemProps) {

	const
		{ controlled, value, setValue, setOnChangeGroupEffect, onChangeGroup } =
			useContext(ItemContext),

		radioButtonRef =
			useRef<RadioButtonRef>(null),

		pressHandler: NonNullable<RadioButtonProps["onPress"]> =
			useCallback(event => {
				onPress?.(event)
				if(!controlled) {
					setOnChangeGroupEffect?.(true)
					setValue?.(valueProp)
				} else {
					onChangeGroup?.(valueProp)
				}
			}, [
				controlled,
				valueProp,
				setValue,
				setOnChangeGroupEffect,
				onChangeGroup,
				onPress,
			])

	useImperativeHandle(forwardedRef, () => {
		return Object.defineProperty(
			radioButtonRef.current ?? {} as RadioButtonRef,
			"checked",
			{
				get() {
					return !!radioButtonRef.current?.checked
				},
				// override the checked setter for RadioButtonGroup selected value
				set(value: RadioButtonRef["checked"]) {
					if(!controlled) {
						setValue?.(value ? valueProp : undefined)
					}
				},
				configurable: true,
				enumerable: true,
			},
		) as RadioButtonRef & Pick<RadioButtonRef, "checked">
	}, [
		controlled,
		valueProp,
		setValue,
	])

	return (
		<RadioButton
			{ ...props }
			value={ value }
			checked={ value === valueProp }
			onPress={ pressHandler }
			ref={ radioButtonRef }
		/>
	)

}
