import {
	useCallback,
	useContext,
	useRef,
	useState,
} from "react"

import type {
	Meta,
	StoryFn,
} from "@storybook/react-native"

import {
	Button,
	CarbonStyleSheet,
	SideNav,
	SideNavList,
	SideNavListDivider,
	SideNavListItem,
	Text,
	ThemeContext,
	ThemeProvider,
	UIShell as CarbonUIShell,
	UIShellEndPanel,
	UIShellHeader,
	UIShellHeaderName,
	UIShellHeaderNav,
	UIShellHeaderSwitcher,
	UIShellHeaderUtilities,
	UIShellHeaderUtilitiesItem,
	UIShellStartPanel,
	type UIShellProps,
	type UIShellRef,
} from "@audira/carbon-react-native"

import IconCarbonForIbmProduct from "@carbon/icons/svg/32/carbon-for-ibm-product.svg"
import IconSearch from "@carbon/icons/svg/32/search.svg"

export default {
	title: "Components/UI Shell",
	component: CarbonUIShell,
	argTypes: {
		defaultStartPanelCollapsableMode: {
			table: {
				readonly: true,
			},
		},
	},
} satisfies Meta<UIShellProps>

export const UIShell: StoryFn<UIShellProps> = args => {

	const
		uiShellRef =
			useRef<UIShellRef>(null),

		[linkState, setLinkState] =
			useState(0),

		themeContext =
			useContext(ThemeContext)

	return (
		<CarbonUIShell
			{ ...args }
			ref={ uiShellRef }
			header={
				<UIShellHeader>
					<UIShellHeaderName prefix="IBM">
						[Platform]
					</UIShellHeaderName>

					<UIShellHeaderNav>
						<UIShellHeaderNav.Item
							text="Link 1"
							selected={ linkState == 0 }
							onPress={ setLinkState.bind(this, 0) }
						/>
						<UIShellHeaderNav.Item
							text="Link 2"
							selected={ linkState == 1 }
							onPress={ setLinkState.bind(this, 1) }
						/>
					</UIShellHeaderNav>

					<UIShellHeaderUtilities>
						<UIShellHeaderUtilitiesItem Icon={ IconSearch }/>
						<UIShellHeaderUtilitiesItem Icon={ IconCarbonForIbmProduct }/>
						<UIShellHeaderSwitcher/>
					</UIShellHeaderUtilities>
				</UIShellHeader>
			}
			startPanel={
				<UIShellStartPanel>
					<SideNav>
						<SideNavList>
							<SideNavListItem
								text="Menu 1"
								Icon={ IconCarbonForIbmProduct }
							/>
							<SideNavListItem
								text="Menu 2"
								Icon={ IconCarbonForIbmProduct }
								selected
							>
								<SideNavList>
									<SideNavListItem
										text="Menu A"
									/>
									<SideNavListItem
										text="Menu B"
										selected
									/>
								</SideNavList>
							</SideNavListItem>
						</SideNavList>
						<SideNavListDivider/>
						<SideNavList>
							<SideNavListItem
								text="Link 1"
								href="https://github.com/RakaDoank"
							/>
							<SideNavListItem
								text="Link 2"
								href="https://github.com/RakaDoank"
							/>
						</SideNavList>
					</SideNav>
				</UIShellStartPanel>
			}
			endPanel={
				<ThemeProvider
					// we can inverse the color scheme
					colorScheme={ themeContext.colorScheme == "gray_10" ? "gray_100" : "gray_10" }
				>
					<UIShellEndPanel>
						<SideNav>
							<SideNavList>
								<SideNavListItem text="Menu 1"/>
								<SideNavListItem text="Menu 2"/>
								<SideNavListItem text="Menu 3"/>
								<SideNavListDivider/>
								<SideNavListItem text="Link 1" href="#"/>
								<SideNavListItem text="Link 2" href="#"/>
							</SideNavList>
						</SideNav>
					</UIShellEndPanel>
				</ThemeProvider>
			}
		>
			<Text type="heading_05">
				UIShell
			</Text>
			<Text>
				The UI shell app-frame and navigation pattern, made up of four modular parts –
				a header, a start panel, content panel, and a end panel – that can be used alone or together.
			</Text>
		</CarbonUIShell>
	)
}
UIShell.storyName = "UI Shell"
UIShell.args = {
	defaultStartPanelCollapsableMode: "default",
}

export const UIShellStartPanelAlwaysCollapsable: StoryFn<UIShellProps> = args => {

	const
		uiShellRef =
			useRef<UIShellRef>(null),

		[linkState, setLinkState] =
			useState(0)

	return (
		<CarbonUIShell
			{ ...args }
			ref={ uiShellRef }
			defaultStartPanelCollapsableMode="always_collapsable"
			header={
				<UIShellHeader>
					<UIShellHeaderName prefix="IBM">
						[Platform]
					</UIShellHeaderName>
					<UIShellHeaderNav>
						<UIShellHeaderNav.Item
							text="Link 1"
							selected={ linkState == 0 }
							onPress={ setLinkState.bind(this, 0) }
						/>
						<UIShellHeaderNav.Item
							text="Link 2"
							selected={ linkState == 1 }
							onPress={ setLinkState.bind(this, 1) }
						/>
					</UIShellHeaderNav>
				</UIShellHeader>
			}
			startPanel={
				<UIShellStartPanel>
					<SideNav>
						<SideNavList>
							<SideNavListItem
								text="Menu 1"
								Icon={ IconCarbonForIbmProduct }
								selected
							/>
							<SideNavListItem
								text="Menu 2"
								Icon={ IconCarbonForIbmProduct }
							/>
							<SideNavListDivider/>
							<SideNavListItem
								text="Menu 3"
							/>
							<SideNavListItem
								text="Menu 4"
							/>
						</SideNavList>
					</SideNav>
				</UIShellStartPanel>
			}
		>
			<Text type="heading_05">
				UIShell
			</Text>
			<Text>
				The UI shell app-frame and navigation pattern, made up of four modular parts –
				a header, a start panel, content panel, and a end panel – that can be used alone or together.
			</Text>
		</CarbonUIShell>
	)
}
UIShellStartPanelAlwaysCollapsable.storyName = "Always Collapsable startPanel"
UIShellStartPanelAlwaysCollapsable.args = {
	defaultStartPanelCollapsableMode: "always_collapsable",
}

export const UIShellStartPanelManual: StoryFn<UIShellProps> = args => {

	const
		uiShellRef =
			useRef<UIShellRef>(null),

		[linkState, setLinkState] =
			useState(0),

		toggleStartPanelVisibility =
			useCallback(() => {
				if(uiShellRef.current) {
					uiShellRef.current.startPanelVisible = !uiShellRef.current.startPanelVisible
				}
			}, [])

	return (
		<CarbonUIShell
			{ ...args }
			ref={ uiShellRef }
			defaultStartPanelCollapsableMode="manual"
			header={
				<UIShellHeader>
					<UIShellHeaderName prefix="IBM">
						[Platform]
					</UIShellHeaderName>
					<UIShellHeaderNav>
						<UIShellHeaderNav.Item
							text="Link 1"
							selected={ linkState == 0 }
							onPress={ setLinkState.bind(this, 0) }
						/>
						<UIShellHeaderNav.Item
							text="Link 2"
							selected={ linkState == 1 }
							onPress={ setLinkState.bind(this, 1) }
						/>
					</UIShellHeaderNav>
				</UIShellHeader>
			}
			startPanel={
				<UIShellStartPanel>
					<SideNav>
						<SideNavList>
							<SideNavListItem
								text="Menu 1"
								Icon={ IconCarbonForIbmProduct }
								selected
							/>
							<SideNavListItem
								text="Menu 2"
								Icon={ IconCarbonForIbmProduct }
							/>
							<SideNavListDivider/>
							<SideNavListItem
								text="Menu 3"
							/>
							<SideNavListItem
								text="Menu 4"
							/>
						</SideNavList>
					</SideNav>
				</UIShellStartPanel>
			}
		>
			<Text type="heading_05">
				UIShell
			</Text>
			<Text>
				The UI shell app-frame and navigation pattern, made up of four modular parts –
				a header, a start panel, content panel, and a end panel – that can be used alone or together.
			</Text>
			<Button.Primary
				text="Toggle startPanel"
				onPress={ toggleStartPanelVisibility }
				style={ CarbonStyleSheet.g.mt_06 }
			/>
		</CarbonUIShell>
	)
}
UIShellStartPanelManual.storyName = "Manual Collapsable startPanel"
UIShellStartPanelManual.args = {
	defaultStartPanelCollapsableMode: "manual",
}
