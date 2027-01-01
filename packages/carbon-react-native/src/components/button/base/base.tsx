import {
	useContext,
} from "react"

import {
	Pressable,
	StyleSheet,
	View,
	type ViewProps,
} from "react-native"

import {
	Spacing,
} from "@audira/carbon-react-native-elements"

import {
	ButtonGroupContext,
	GlobalConfigContext,
} from "../../../_internal/contexts"

import * as CarbonStyleSheet from "../../../carbon-style-sheet"

import {
	Text,
	type TextProps,
} from "../../text"

import type {
	Size,
} from "../size"

import type {
	BaseProps,
} from "./base-props"

export function Base({
	size: sizeProp,
	text,
	textProps,
	textContainerProps,
	Icon,
	iconProps,
	iconNode,
	IconAlt,
	iconAltProps,
	nodes,
	InlineLoading,
	inlineLoadingProps,
	style,
	role = "button",
	"aria-label": ariaLabel,
	dir,
	...props
}: BaseProps) {

	const
		globalConfigContext =
			useContext(GlobalConfigContext),

		buttonGroupContext =
			useContext(ButtonGroupContext),

		size =
			sizeProp ?? buttonGroupContext.size ?? "large_productive",

		iconSize =
			getIconSize(size),

		iconMarginStyle =
			mapIconMarginStyle[`${!!text}`]

	return (
		<Pressable
			{ ...props }
			role={ role }
			aria-label={ ariaLabel ?? text }
			// @ts-expect-error HTML attribute
			dir={ dir ?? globalConfigContext.rtl ? "rtl" : undefined }
			style={ [
				CarbonStyleSheet.g.flex_row,
				CarbonStyleSheet.g.justify_between,
				CarbonStyleSheet.g.overflow_hidden,
				baseStyle.base,
				globalConfigContext.rtl ? CarbonStyleSheet.g.rtl : undefined,
				mapContainerStyle[`${!!text}`][`${!!Icon || !!iconNode}`],
				sizeStyle[size],
				mapStyleInButtonGroup[`${!!buttonGroupContext.vertical}`][`${!!buttonGroupContext.fluid}`],
				style,
			] }
		>
			{ nodes?.prepend }

			{ !InlineLoading || inlineLoadingProps?.state === "inactive" ? (<>
				{ !!text && (
					<View
						{ ...textContainerProps }
						role={ textContainerProps?.role || "none" }
						style={ [
							CarbonStyleSheet.g.flex_auto,
							CarbonStyleSheet.g.flex_row,
							CarbonStyleSheet.g.items_center,
							CarbonStyleSheet.g.h_full,
							CarbonStyleSheet.g.max_w_large,
							CarbonStyleSheet.g.gap_x_03,
							baseStyle.textContainer,
							textContainerProps?.style,
						] }
					>
						{ !!IconAlt && (
							<IconAlt
								{ ...iconAltProps }
								width={ iconProps?.width ?? iconSize }
								height={ iconProps?.height ?? iconSize }
								// @ts-expect-error HTML attribute
								dir={ globalConfigContext.rtl ? "rtl" : undefined }
							/>
						) }
						<Text
							{ ...textProps }
							type={ getTextType(size) }
						>
							{ text }
						</Text>
					</View>
				) }

				{ (!!Icon && !iconNode) ? (
					<Icon
						{ ...iconProps }
						width={ iconProps?.width ?? iconSize }
						height={ iconProps?.height ?? iconSize }
						// @ts-expect-error HTML attribute
						dir={ globalConfigContext.rtl ? "rtl" : undefined }
						style={ [
							getIconMarginTopStyle(size),
							iconMarginStyle,
							iconProps?.style,
						] }
					/>
				) : iconNode?.(
					iconSize,
					[
						getIconMarginTopStyle(size),
						iconMarginStyle,
					],
				) }
			</>) : (
				<InlineLoading
					{ ...inlineLoadingProps }
					text={ inlineLoadingProps?.text || text || "" }
					style={ [
						baseStyle.inlineLoading,
						inlineLoadingProps?.style,
					] }
				/>
			) }

			{ nodes?.append }
		</Pressable>
	)

}

const
	baseStyle =
		StyleSheet.create({
			base: {
				borderWidth: 1,
				borderStyle: "solid",
				borderColor: "transparent",
			},
			/**
			 * Start Padding
			 */
			containerPaddingStart: {
				paddingStart: Spacing.spacing_05,
			},
			/**
			 * End Padding with icon
			 */
			containerPaddingEnd05: {
				paddingEnd: Spacing.spacing_05,
			},
			/**
			 * End Padding without icon
			 */
			containerPaddingEnd10: {
				paddingEnd: Spacing.spacing_10,
			},

			textContainer: {
				maxHeight: 48,
			},

			iconMargin: {
				marginStart: Spacing.spacing_07,
			},

			inlineLoading: {
				height: "100%",
				maxHeight: 48,
			},
		}),

	sizeStyle =
		StyleSheet.create<Record<Size, {
			height: number
		}>>({
			small: {
				height: 32,
			},
			medium: {
				height: 40,
			},
			large_productive: {
				height: 48,
			},
			large_expressive: {
				height: 48,
			},
			extra_large: {
				height: 64,
			},
			"2xl": {
				height: 80,
			},
		}),

	mapContainerStyle: {
		[HasText in `${boolean}`]: {
			[HasIcon in `${boolean}`]: BaseProps["style"]
		}
	} =
		{
			false: {
				false:	[baseStyle.containerPaddingEnd05, baseStyle.containerPaddingStart],
				true:	[baseStyle.containerPaddingEnd05, baseStyle.containerPaddingStart],
			},
			true: {
				false:	[baseStyle.containerPaddingEnd10, baseStyle.containerPaddingStart],
				true:	[baseStyle.containerPaddingEnd05, baseStyle.containerPaddingStart],
			},
		},

	/**
	 * https://carbondesignsystem.com/components/button/style/#typography
	 */
	mapTextTypeByExpressive: Record<"true" | "false", NonNullable<TextProps["type"]>> =
		{
			false: "body_compact_01",
			true: "body_compact_02",
		},

	mapIconSizeByExpressive: Record<"true" | "false", number> =
		{
			false: 16,
			true: 20,
		},

	mapIconMarginStyle: {
		[HasText in `${boolean}`]: ViewProps["style"]
	} =
		{
			false: null,
			true: baseStyle.iconMargin,
		},

	mapStyleInButtonGroup: {
		[IsVertical in `${boolean}`]: {
			[IsFluid in `${boolean}`]: ViewProps["style"]
		}
	} =
		{
			false: {
				false: CarbonStyleSheet.g.self_start,
				true: CarbonStyleSheet.g.flex_1,
			},
			true: {
				false: CarbonStyleSheet.g.self_stretch,
				true: CarbonStyleSheet.g.self_stretch,
			},
		}

/**
 * Expressive only when button size is LARGE_EXPRESSIVE. You can see this link  
 * https://carbondesignsystem.com/components/button/style/#sizes
 */
function isExpressiveStr(
	Size: BaseProps["size"],
): "true" | "false" {
	return `${Size === "large_expressive"}`
}

// function getContainerPaddingRight(
// 	text: boolean,
// 	icon: boolean,
// ) {
// 	return mapContainerEndPR[`${text}`][`${icon}`]
// }

/**
 * Expressive only when button size is LARGE_EXPRESSIVE. You can see this link  
 * https://carbondesignsystem.com/components/button/style/#sizes
 */
function getTextType(size: BaseProps["size"]) {
	return mapTextTypeByExpressive[isExpressiveStr(size)]
}

/**
 * Expressive only when button size is LARGE_EXPRESSIVE. You can see this link  
 * https://carbondesignsystem.com/components/button/style/#sizes
 */
function getIconSize(size: BaseProps["size"]) {
	return mapIconSizeByExpressive[isExpressiveStr(size)]
}

function getIconMarginTopStyle(size: NonNullable<BaseProps["size"]>) {
	const
		iconSize =
			mapIconSizeByExpressive[isExpressiveStr(size)],

		height =
			Math.min(sizeStyle[size].height, sizeStyle.large_productive.height) // 48 at max

	return {
		marginTop: (height / 2) - (iconSize / 2),
	}
}
