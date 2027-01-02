import {
	useCallback,
	useContext,
	useRef,
	useState,
} from "react"

import {
	Platform,
	StyleSheet,
	type TextStyle,
	type ViewStyle,
} from "react-native"

import {
	Color,
} from "@audira/carbon-react-native-elements"

import {
	SideNavListContext,
} from "../../_internal/contexts/side-nav-list-context"
import {
	SideNavListItemContext,
} from "../../_internal/contexts/side-nav-list-item-context"

import * as CarbonStyleSheet from "../../carbon-style-sheet"

import {
	ThemeContext,
} from "../../contexts/theme"

import {
	useDirection,
} from "../../hooks/use-direction"

import {
	Box,
} from "../box"

import {
	BaseColor as ButtonBaseColor,
	type BaseColorProps as ButtonBaseColorProps,
	type BaseColorState as ButtonBaseColorState,
} from "../button/base-color"

import type {
	SideNavListItemProps,
} from "./side-nav-list-item-props"

export function SideNavListItem({
	Icon,
	text,
	buttonProps,
	href,
	anchorProps,
	children,
	selected,
	role = "listitem",
	ref,
	dir: dirProp,
	tabIndex = -1,
	...props
}: SideNavListItemProps) {

	CarbonStyleSheet.use(carbonStyleSheet)

	const
		dir =
			useDirection(dirProp),

		sideNavListContext =
			useContext(SideNavListContext),

		sideNavListItemContext =
			useContext(SideNavListItemContext),

		themeContext =
			useContext(ThemeContext),

		collapsibleList =
			useRef({
				Collapsible: children?.props
					? (require("../collapsible") as typeof import("../collapsible")).Collapsible
					: undefined,
				AnimatedCollapsibleChevron: children?.props
					? (require("../../_internal/components/animated-collapsible-chevron/animated-collapsible-chevron") as typeof import("../../_internal/components/animated-collapsible-chevron")).AnimatedCollapsibleChevron
					: undefined,
			}),

		[open, setOpen] =
			useState(false)

	const
		onPress: NonNullable<ButtonBaseColorProps["onPress"]> =
			useCallback(event => {
				buttonProps?.onPress?.(event)
				if(children?.type) {
					setOpen(o => !o)
				}
			}, [
				buttonProps,
				children?.type,
			])

	return (
		<SideNavListItemContext.Provider
			value={{
				sideNavListItem: true,
				parentHasIcon: !!Icon,
			}}
		>
			<Box
				{ ...props }
				ref={ ref }
				dir={ dirProp }
				role={ role }
				tabIndex={ tabIndex }
			>
				<AnchorWrapper
					{ ...anchorProps }
					href={ href }
					title={ anchorProps?.title || text }
					tabIndex={ anchorProps?.tabIndex ?? -1 }
				>
					<ButtonBaseColor
						{ ...buttonProps }
						size={ buttonProps?.size || "small" }
						text={ text }
						textProps={{
							...buttonProps?.textProps,
							numberOfLines: buttonProps?.textProps?.numberOfLines ?? 1,
							weight: buttonProps?.textProps?.weight ?? "600",
						}}
						textContainerProps={{
							style: sideNavListContext.level == 1
								? CarbonStyleSheet.g.gap_x_06
								: undefined,
						}}
						IconAlt={ Icon }
						iconNode={
							// eslint-disable-next-line react-hooks/refs
							(!href && children?.props && collapsibleList.current.AnimatedCollapsibleChevron)
								// eslint-disable-next-line react/no-unstable-nested-components
								? (iconColorState_, iconSize_, iconStyle_) => collapsibleList.current.AnimatedCollapsibleChevron ? (
									<collapsibleList.current.AnimatedCollapsibleChevron
										open={ open }
										color={ iconColorState_ }
										size={ iconSize_ }
										style={ iconStyle_ }
									/>
								) : undefined
								: undefined
						}
						android_rippleEffectColor={ androidRippleEffectColor[themeContext.colorScheme] }
						colorStateStyle={{
							background: {
								default: selected && !open
									? carbonStyleSheet.backgroundSelected
									: carbonStyleSheet.background_default,
								disabled: carbonStyleSheet.background_disabled,
								focused: carbonStyleSheet.background_focused,
								hovered: carbonStyleSheet.background_hovered,
								pressed: carbonStyleSheet.background_pressed,
							},
							text: {
								default: selected && !open
									? carbonStyleSheet.text_pressed
									: carbonStyleSheet.text_default,
								disabled: carbonStyleSheet.text_disabled,
								focused: carbonStyleSheet.text_default,
								hovered: carbonStyleSheet.text_hovered,
								pressed: carbonStyleSheet.text_pressed,
							},
							icon: iconColorState[themeContext.colorScheme],
						}}
						nodes={{
							prepend: selected && !open ? (
								<Box
									role="none"
									style={ [
										CarbonStyleSheet.g.absolute,
										carbonStyleSheet.highlighterView,
										dir == "ltr"
											? carbonStyleSheet.highlighterViewLtr
											: carbonStyleSheet.highlighterViewRtl,
									] }
								/>
							) : undefined,
						}}
						onPress={ onPress }
						innerFocusBox={ false }
						style={ [
							CarbonStyleSheet.g.w_full,
							styleSheet.button,
							sideNavListContext.level > 1
								? !sideNavListItemContext.parentHasIcon
									? CarbonStyleSheet.g.ps_07
									: styleSheet.ps72
								: undefined,
							buttonProps?.style,
						] }
					/>
				</AnchorWrapper>

				{ /* eslint-disable-next-line react-hooks/refs */ }
				{ (!href && children?.props && collapsibleList.current.Collapsible) && (
					// eslint-disable-next-line react-hooks/refs
					<collapsibleList.current.Collapsible
						open={ open }
					>
						{ children }
					</collapsibleList.current.Collapsible>
				) }
			</Box>
		</SideNavListItemContext.Provider>
	)

}

interface AnchorWrapperProps extends React.ComponentProps<"a"> {
}
function AnchorWrapper({
	href,
	children,
	...props
}: AnchorWrapperProps) {

	if(href && Platform.OS == "web") {
		return (
			<a
				{ ...props }
				href={ href }
			>
				{ children }
			</a>
		)
	}

	return children

}

const
	styleSheet =
		StyleSheet.create({
			button: {
				borderWidth: 0,
				outlineOffset: -2,
				outlineWidth: 2,
			},
			ps72: {
				paddingStart: 72,
			},
		}),

	carbonStyleSheet =
		CarbonStyleSheet.create<Record<
			| `background_${ButtonBaseColorState}`
			| `backgroundSelected`
			| `text_${Exclude<ButtonBaseColorState, "focused">}`
			| `highlighterView`
			| `highlighterViewLtr`
			| `highlighterViewRtl`,
			ViewStyle | TextStyle
		>>({
			background_default: {
				backgroundColor: "transparent",
			},
			background_disabled: {
				backgroundColor: CarbonStyleSheet.color.button_disabled,
			},
			background_focused: {
				backgroundColor: CarbonStyleSheet.color.background_hover,
				outlineColor: CarbonStyleSheet.color.focus,
			},
			background_hovered: {
				backgroundColor: CarbonStyleSheet.color.background_hover,
			},
			background_pressed: {
				backgroundColor: CarbonStyleSheet.color.background_hover,
				outlineColor: CarbonStyleSheet.color.focus,
			},
			backgroundSelected: {
				backgroundColor: CarbonStyleSheet.color.background_selected,
			},
			text_default: {
				color: CarbonStyleSheet.color.text_secondary,
			},
			text_disabled: {
				color: CarbonStyleSheet.color.text_disabled,
			},
			text_hovered: {
				color: CarbonStyleSheet.color.text_primary,
			},
			text_pressed: {
				color: CarbonStyleSheet.color.text_primary,
			},
			highlighterView: {
				top: 0,
				bottom: 0,
				borderStartWidth: 3,
				borderStartColor: CarbonStyleSheet.color.border_interactive,
			},
			highlighterViewLtr: {
				left: 0,
			},
			highlighterViewRtl: {
				right: 0,
			},
		}),

	androidRippleEffectColor: Record<ThemeContext["colorScheme"], string> =
		{
			gray_10: Color.Token.gray_10.button_secondary_active,
			gray_100: Color.Token.gray_100.button_secondary_active,
		},

	iconColorState: {
		[ColorScheme in ThemeContext["colorScheme"]]: {
			[State in keyof ButtonBaseColorProps["colorStateStyle"]["icon"]]: string
		}
	} =
		{
			gray_10: {
				default: Color.Token.gray_10.icon_secondary,
				hovered: Color.Token.gray_10.icon_primary,
				focused: Color.Token.gray_10.icon_primary,
				disabled: Color.Token.gray_10.icon_disabled,
				pressed: Color.Token.gray_10.icon_primary,
			},
			gray_100: {
				default: Color.Token.gray_100.icon_secondary,
				hovered: Color.Token.gray_100.icon_primary,
				focused: Color.Token.gray_100.icon_primary,
				disabled: Color.Token.gray_100.icon_disabled,
				pressed: Color.Token.gray_100.icon_primary,
			},
		}
