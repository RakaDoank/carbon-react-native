import {
	useRef,
} from "react"

import type {
	Meta,
	StoryFn,
} from "@storybook/react-native"

import {
	Button,
	Checkbox,
	SideNav,
	Text,
	UIShell as CarbonUIShell,
	UIShellEndPanel,
	UIShellStartPanel,
	type UIShellProps,
	type UIShellRef,
} from "@audira/carbon-react-native"

export default {
	title: "Components/UI Shell",
	component: CarbonUIShell,
} satisfies Meta<UIShellProps>

export const UIShell: StoryFn<UIShellProps> = args => {

	const uiShellRef = useRef<UIShellRef>(null)

	const testUIShellLeftPanel = () => {
		if(uiShellRef.current) {
			uiShellRef.current.startPanelVisible = !uiShellRef.current.startPanelVisible
		}
	}

	return (
		<CarbonUIShell
			{ ...args }
			ref={ uiShellRef }
			header={
				<Text>
					Hola
				</Text>
			}
			startPanel={
				<UIShellStartPanel>
					<SideNav/>
				</UIShellStartPanel>
			}
			endPanel={
				<UIShellEndPanel>
					<Checkbox label="Check me"/>
					<Button.Secondary text="Hola"
						onPress={ testUIShellLeftPanel }
					/>
				</UIShellEndPanel>
			}
		>
			<Text type="heading_05">
				UIShell
			</Text>
			<Text>
				The UI shell app-frame and navigation pattern, made up of four modular parts –
				a header, a left panel, content panel, and a right panel – that can be used alone or together.
			</Text>
		</CarbonUIShell>
	)
}
