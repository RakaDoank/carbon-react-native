import {
	forwardRef,
	useContext,
} from "react"

import {
	StyleSheet,
} from "react-native"

import {
	Color,
	Spacing,
} from "@audira/carbon-react-native-elements"

import IconWarningAltFilled from "@carbon/icons/svg/32/warning--alt--filled.svg"
import IconWarningFilled from "@carbon/icons/svg/32/warning--filled.svg"

import {
	ThemeContext,
} from "../../contexts"

import type {
	ThemeType,
} from "../../types"

import {
	FormHelperText,
} from "../form-helper-text"

import {
	FormLabel,
} from "../form-label"

import {
	TextInputField,
} from "../text-input-field"

import type {
	TextInputFluidProps,
} from "./text-input-fluid-props"

import type {
	TextInputFluidRef,
} from "./text-input-fluid-ref"

export const TextInputFluid = forwardRef<TextInputFluidRef, TextInputFluidProps>(
	function TextInputFluid(
		{
			label,
			helperText,
			interactiveState,
			style,
			textInputStyle,
			blockStartNode,
			blockEndNode,
			...textInputFieldProps
		},
		ref,
	) {

		const
			themeContext =
				useContext(ThemeContext)

		return (
			<TextInputField
				ref={ ref }
				{ ...textInputFieldProps }
				size="medium"
				interactiveState={ interactiveState }
				hideInteractiveStateIcon
				blockStartNode={ (<>
					<FormLabel
						label={ label }
						style={ styleSheet.label }
					/>
					{ blockStartNode }
				</>) }
				blockEndNode={ (<>
					{ !!helperText && (
						<FormHelperText
							text={ helperText }
							style={ [
								styleSheet.helperText,
							] }
							textTrailing={
								interactiveState === "invalid" ? (
									<IconWarningFilled
										width={ 16 }
										height={ 16 }
										fill={ mapIconInvalidColor[themeContext.colorScheme] }
									/>
								) : interactiveState === "warning" ? (
									<IconWarningAltFilled
										width={ 16 }
										height={ 16 }
										fill={ mapIconWarningColor[themeContext.colorScheme] }
									/>
								) : undefined
							}
						/>
					) }
					{ blockEndNode }
				</>) }
				style={ [
					styleSheet.textInputFluid,
					helperText?.length
						? styleSheet.textInputFieldMinHeight96
						: styleSheet.textInputFieldMinHeight64,
					style,
				] }
				textInputStyle={ [
					helperText?.length
						? styleSheet.rnTextInputNoBorderBottom
						: undefined,
					textInputStyle,
				] }
			/>
		)

	},
)

const
	styleSheet =
		StyleSheet.create({
			textInputFluid: {
				paddingTop: 13,
				height: "auto", // height varies
			},
			textInputFieldMinHeight64: {
				minHeight: Spacing.spacing_10,
			},
			textInputFieldMinHeight96: {
				minHeight: Spacing.spacing_12,
			},
			label: {
				paddingLeft: Spacing.spacing_05,
				paddingRight: Spacing.spacing_05,
			},
			rnTextInputNoBorderBottom: {
				marginLeft: Spacing.spacing_05,
				marginRight: Spacing.spacing_05,
				paddingLeft: 0,
				paddingRight: 0,
			},
			helperText: {
				justifyContent: "space-between",
				paddingTop: Spacing.spacing_03,
				paddingBottom: Spacing.spacing_03,
				paddingLeft: Spacing.spacing_05,
				paddingRight: Spacing.spacing_05,
			},
		}),

	mapIconInvalidColor: Record<ThemeType.ColorScheme, string> =
		{
			gray_10: Color.Token.gray_10.support_error,
			gray_100: Color.Token.gray_100.support_error,
		},

	mapIconWarningColor: Record<ThemeType.ColorScheme, string> =
		{
			gray_10: Color.Token.gray_10.support_warning,
			gray_100: Color.Token.gray_100.support_warning,
		}
