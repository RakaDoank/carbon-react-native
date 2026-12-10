import {
	forwardRef,
	useContext,
} from "react"

import {
	StyleSheet,
	View,
	type ViewStyle,
} from "react-native"

import {
	Spacing,
} from "@audira/carbon-react-native-elements"

import {
	ButtonGroupContext,
	GlobalConfigContext,
} from "../../_internal/contexts"

import * as CarbonStyleSheet from "../../carbon-style-sheet"

import type {
	ButtonGroupProps,
} from "./button-group-props"

import type {
	ButtonGroupRef,
} from "./button-group-ref"

export const ButtonGroup = forwardRef<ButtonGroupRef, ButtonGroupProps>(
	function ButtonGroup(
		{
			button1,
			button2,
			button3,
			oneAlone,
			size = "large_productive",
			fluid,
			vertical,
			style,
			dir,
			...props
		},
		ref,
	) {

		const
			globalConfigContext =
				useContext(GlobalConfigContext),

			styleFlexDir =
				mapStyleFlexDir[`${!!vertical}`],

			styleFluid =
				mapStyleFluid[`${!!fluid}`],

			rtlStyle =
				globalConfigContext.rtl && !vertical ? CarbonStyleSheet.g.rtl : undefined

		return (
			<ButtonGroupContext.Provider
				value={{
					size,
					fluid,
					vertical,
				}}
			>
				<View
					ref={ ref }
					{ ...props }
					// @ts-expect-error HTML
					dir={ dir ?? globalConfigContext.rtl ? "rtl" : undefined }
					style={ [
						styleFlexDir,
						styleFluid,
						oneAlone ? CarbonStyleSheet.g.justify_between : undefined,
						rtlStyle,
						style,
					] }
				>
					{ !oneAlone || vertical ? (<>
						{ button1 }
						{ button2 }
						{ button3 }
					</>) : (<>
						<View
							style={ [
								styleSheet.firstButtonContainer,
							] }
						>
							{ button1 }
						</View>
						<View
							style={ [
								styleFlexDir,
								styleFluid,
								styleSheet.lastTwoButttonContainer,
								CarbonStyleSheet.g.justify_end,
								rtlStyle,
							] }
						>
							{ button2 }
							{ button3 }
						</View>
					</>) }
				</View>
			</ButtonGroupContext.Provider>
		)

	},
)

const
	styleSheet =
		StyleSheet.create({
			fixedGroup: {
				gap: Spacing.spacing_05,
			},
			fluidGroup: {
				gap: 1,
			},
			firstButtonContainer: {
				width: "25%",
			},
			lastTwoButttonContainer: {
				width: "50%",
			},
		}),

	mapStyleFlexDir: {
		[IsVertical in `${boolean}`]: ViewStyle
	} =
		{
			false: CarbonStyleSheet.g.flex_row,
			true: CarbonStyleSheet.g.flex_col_reverse,
		},

	mapStyleFluid: { [IsFluid in `${boolean}`]: ViewStyle } =
		{
			false: styleSheet.fixedGroup,
			true: styleSheet.fluidGroup,
		}
