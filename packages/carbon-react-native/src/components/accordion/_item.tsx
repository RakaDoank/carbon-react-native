import {
	useCallback,
	useContext,
	useImperativeHandle,
	useRef,
	useState,
} from "react"

import {
	StyleSheet,
	View,
	type ViewInstance,
} from "react-native"

import {
	Spacing,
} from "@audira/carbon-react-native-elements"

import {
	GlobalConfigContext,
} from "../../_internal/contexts"

import * as CarbonStyleSheet from "../../carbon-style-sheet"

import {
	Collapsible,
} from "../collapsible"

import {
	Context,
} from "./_context"

import {
	Header,
} from "./_header"

import {
	Motion,
} from "./_motion"

import type {
	AccordionHeaderProps,
} from "./accordion-header-props"

import type {
	AccordionItemProps,
} from "./accordion-item-props"

import type {
	AccordionItemRefBase,
} from "./accordion-item-ref-base"

export function Item({
	defaultOpen,
	open: openProp,
	title,
	children,
	style: styleProp,
	onPressHeader,
	headerProps,
	ref: forwardedRef,
	...props
}: AccordionItemProps) {

	const
		globalConfigContext =
			useContext(GlobalConfigContext),

		accordionContext =
			useContext(Context),

		ref =
			useRef({
				allowOnChangeEffect: false,
			}),

		viewRef =
			useRef<ViewInstance>(null),

		[openSelf, setOpenSelf] =
			useState(!!defaultOpen),

		controlled =
			typeof openProp !== "undefined",

		open =
			controlled ? !!openProp : openSelf

	const
		pressHandler: NonNullable<AccordionHeaderProps["onPress"]> =
			useCallback(event => {
				onPressHeader?.(event)
				if(!controlled) {
					ref.current.allowOnChangeEffect = true
					setOpenSelf(state => !state)
				}
			}, [
				controlled,
				onPressHeader,
			])

	useImperativeHandle(forwardedRef, () => {
		return Object.defineProperty(
			viewRef.current ?? {} as ViewInstance,
			"open",
			{
				get() {
					return open
				},
				set(value: boolean) {
					if(!controlled) {
						setOpenSelf(value)
					}
				},
				configurable: true,
				enumerable: true,
			},
		) as ViewInstance & AccordionItemRefBase
	}, [
		open,
		controlled,
	])

	return (
		<View
			{ ...props }
			ref={ viewRef }
			style={ styleProp }
		>
			<Header
				{ ...headerProps }
				open={ open }
				size={ accordionContext.size }
				text={ title }
				flushAlignment={ accordionContext.flushAlignment }
				onPress={ pressHandler }
			/>

			<Collapsible
				motion={ Motion }
				open={ open }
				dir={ globalConfigContext.rtl ? "rtl" : undefined }
				contentContainerProps={{
					style: [
						globalConfigContext.rtl ? CarbonStyleSheet.g.rtl : undefined,
						accordionContext.collapsibleContentContainerStyle,
						style.panel,
					],
				}}
			>
				{ children }
			</Collapsible>
		</View>
	)

}

const
	style =
		StyleSheet.create({
			panel: {
				paddingTop: Spacing.spacing_03,
				paddingBottom: Spacing.spacing_06,
				paddingLeft: Spacing.spacing_05,
			},
		})
