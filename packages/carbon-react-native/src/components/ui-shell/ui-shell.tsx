import {
	useEffect,
	useImperativeHandle,
	useRef,
	useState,
} from "react"

import {
	Animated,
	Dimensions,
	Platform,
} from "react-native"

import {
	Breakpoint,
} from "@audira/carbon-react-native-elements"

import {
	UIShellContext,
} from "../../_internal/contexts"

import * as CarbonStyleSheet from "../../carbon-style-sheet"

import {
	Box,
	type BoxProps,
	type BoxRef,
} from "../box"

import type {
	UIShellProps,
} from "./ui-shell-props"

import type {
	UIShellRefBase,
} from "./ui-shell-ref-base"

/**
 * The UI shell app-frame and navigation pattern, made up of four modular parts –
 * a header, a left panel, content panel, and a right panel – that can be used alone or together.
 * Use this component at the highest possible level of the hierarchy (tree level).
 * 
 * For the panel, you should also use this component with `UIShellLeftPanel` and/or `UIShellRightPanel`,
 * and these panels are hidden in the breakpoint "large" and smaller (<= 1056). To show the hidden panel,
 * you need to use this component's method from ref.
 * 
 * For web, it is better to use `<html>` or `<body>` scroll. Therefore, `contentContainerProps.scrollEnabled` is false by default on web, but remains the default value (true) for non-web platform.
 * 
 * For further contexts, UIShell tree is structured like this below
 * ```
 * - View (UIShell)
 *   - (header)
 *   - View
 *     - (leftPanel)
 *     - ScrollView
 *       - (children)
 *     - (rightPanel)
 * ```
 */
export function UIShell({
	children,
	header,
	startPanel,
	endPanel,
	panelContainerProps,
	contentContainerProps,
	style,
	ref,
	...props
}: UIShellProps) {

	CarbonStyleSheet.use(styleSheet)

	const
		boxRef =
			useRef<BoxRef>(null),

		uiShellContextRef =
			useRef<UIShellContext>({
				uiShell: true,
				startPanelRef: null,
				endPanelRef: null,
			}),

		internalRef =
			useRef({
				effectLeftPanel: false,
				startPanelVisibleByRequest: false,
			}),

		overlayRef =
			useRef<OverlayRef>(null),

		/**
		 * 0 = hidden
		 * 1 = visible
		 */
		animatedContent =
			useRef({
				value: new Animated.Value(
					!isGTELargeBreakpoint() || !startPanel
						? 0
						: 1,
				),
				valueRef: !isGTELargeBreakpoint() || !startPanel
					? 0
					: 1,
			})

	useEffect(() => {
		const
			animatedMarginStartValue =
				animatedContent.current.value,

			listenerID =
				animatedMarginStartValue.addListener(cb => {
					animatedContent.current.valueRef = cb.value
				})

		return () => {
			animatedMarginStartValue.removeListener(listenerID)
		}
	}, [])

	useEffect(() => {
		if(!internalRef.current.effectLeftPanel) {
			internalRef.current.effectLeftPanel = true
			return
		}

		if(!startPanel && animatedContent.current.valueRef == 1) {
			setAnimatedContentValue(animatedContent.current.value, 0)
			if(uiShellContextRef.current.startPanelRef) {
				uiShellContextRef.current.startPanelRef.visible = false
			}
		} else if(startPanel && animatedContent.current.valueRef == 0) {
			setAnimatedContentValue(animatedContent.current.value, 1)
			if(uiShellContextRef.current.startPanelRef) {
				uiShellContextRef.current.startPanelRef.visible = true
			}
		}
	}, [startPanel])

	useEffect(() => {
		const listener = Dimensions.addEventListener("change", () => {
			const windowWidth = Dimensions.get("window").width

			if(
				animatedContent.current.valueRef == 1 &&
				!isGTELargeBreakpoint(windowWidth)
			) {
				setAnimatedContentValue(animatedContent.current.value, 0)
				if(uiShellContextRef.current.startPanelRef && !internalRef.current.startPanelVisibleByRequest) {
					uiShellContextRef.current.startPanelRef.visible = false
					overlayRef.current?.setVisible(false)
				}
			} else if(
				animatedContent.current.valueRef == 0 &&
				isGTELargeBreakpoint(windowWidth)
			) {
				setAnimatedContentValue(animatedContent.current.value, 1)
				if(uiShellContextRef.current.startPanelRef) {
					uiShellContextRef.current.startPanelRef.visible = true
					overlayRef.current?.setVisible(true)
				}
			}
		})

		return () => {
			listener.remove()
		}
	}, [])

	useImperativeHandle(ref, () => {
		return Object.defineProperties(
			boxRef.current ?? {} as BoxRef,
			{
				startPanelVisible: {
					get() {
						return !!uiShellContextRef.current.startPanelRef?.visible
					},
					set(value: UIShellRefBase["startPanelVisible"]) {
						if(typeof value === "boolean" && uiShellContextRef.current.startPanelRef) {
							uiShellContextRef.current.startPanelRef.visible = value
							internalRef.current.startPanelVisibleByRequest = value
							setAnimatedContentValue(animatedContent.current.value, value ? 1 : 0)
							overlayRef.current?.setVisible(value)
						}
					},
					configurable: true,
				},
				endPanelVisible: {
					get() {
						return !!uiShellContextRef.current.endPanelRef?.visible
					},
					set(value: UIShellRefBase["endPanelVisible"]) {
						if(typeof value === "boolean" && uiShellContextRef.current.endPanelRef) {
							uiShellContextRef.current.endPanelRef.visible = value
						}
					},
					configurable: true,
				},
			} satisfies Record<keyof UIShellRefBase, PropertyDescriptor>,
		) as BoxRef & UIShellRefBase
	}, [])

	return (
		<UIShellContext.Provider
			// intentionally provide mutable object
			// eslint-disable-next-line react-hooks/refs
			value={ uiShellContextRef.current }
		>
			<Box
				{ ...props }
				ref={ boxRef }
				style={ [
					CarbonStyleSheet.g.flex_auto,
					style,
				] }
			>
				{ /* overlay background for mobile when a leftPanel or rightPanel visible */ }
				<Overlay
					/* eslint-disable react-hooks/refs */
					defaultVisible={ !!animatedContent.current.valueRef }
					/* eslint-enable react-hooks/refs */
					ref={ overlayRef }
				/>

				{ /* UIShellHeader is styled with sticky position on web */ }
				{ header }

				<Box
					{ ...panelContainerProps }
					role={ panelContainerProps?.role || "none" }
					style={ [
						CarbonStyleSheet.g.flex_auto,
						CarbonStyleSheet.g.flex_row,
						panelContainerProps?.style,
					] }
				>
					{ /* startPanel (UIShellPanel) is styled with fixed position on web */ }
					{ startPanel }

					{ !!children && (
						<Animated.ScrollView
							{ ...contentContainerProps }
							role={ contentContainerProps?.role || "main" }
							scrollEnabled={ contentContainerProps?.scrollEnabled ?? (Platform.OS === "web" ? false : true) }
							style={ [
								CarbonStyleSheet.g.flex_auto,
								CarbonStyleSheet.g.w_full,
								CarbonStyleSheet.g.max_w_max,
								{
									/* eslint-disable react-hooks/refs */
									marginStart: animatedContent.current.value.interpolate({
										inputRange: [0, 1],
										outputRange: [0, 256],
									}),
									/* eslint-enable react-hooks/refs */
								},
								contentContainerProps?.style,
							] }
							contentContainerStyle={ [
								styleSheet.contentAreaInner,
								contentContainerProps?.contentContainerStyle,
							] }
						>
							{ children }
						</Animated.ScrollView>
					) }

					{ /* endPanel (UIShellPanel) is styled with fixed position on web */ }
					{ endPanel }
				</Box>
			</Box>
		</UIShellContext.Provider>
	)

}

const
	styleSheet =
		CarbonStyleSheet.create({
			overlay: {
				backgroundColor: CarbonStyleSheet.color.overlay,
				display: "flex",
				[CarbonStyleSheet.breakpoint.large]: {
					display: "none",
				},
			},
			/**
			 * margin as the gap to the side panel
			 * padding as the column gap even it is a single column
			 */
			contentAreaInner: {
				marginHorizontal: 0,
				paddingHorizontal: 16,
				[CarbonStyleSheet.breakpoint.medium]: {
					marginHorizontal: Breakpoint.medium.margin,
				},
				[CarbonStyleSheet.breakpoint.max]: {
					marginHorizontal: Breakpoint.max.margin,
				},
			},
		})

function isGTELargeBreakpoint(windowWidth?: number) {
	return (windowWidth ?? Dimensions.get("window").width) >= Breakpoint.large.value.px
}

function setAnimatedContentValue(animatedValue: Animated.Value, value: 0 | 1) {
	if(value == 0 || isGTELargeBreakpoint()) {
		Animated.timing(
			animatedValue,
			{
				toValue: value,
				duration: 0,
				useNativeDriver: true,
				delay: value == 0 ? 64 : 0,
			},
		).start()
	}
}

interface OverlayProps extends Omit<BoxProps, "children" | "ref"> {
	defaultVisible?: boolean,
	ref?: React.Ref<OverlayRef>,
}
interface OverlayRef {
	setVisible(value: boolean): void,
}
function Overlay({
	defaultVisible,
	ref,
	style,
	...props
}: OverlayProps) {

	const [visible, setVisible] = useState(!!defaultVisible)

	useImperativeHandle(ref, () => {
		return {
			setVisible,
		}
	}, [])

	if(!visible) {
		return null
	}

	return (
		<Box
			{ ...props }
			style={ [
				CarbonStyleSheet.absoluteFill,
				CarbonStyleSheet.g.fixed,
				styleSheet.overlay,
				style,
			] }
		/>
	)

}
