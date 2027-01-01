import type {
	ViewProps,
} from "react-native"

import type {
	SvgProps,
} from "react-native-svg"

import type {
	BoxProps,
} from "../box/box-props"

import type {
	BaseColorProps as ButtonBaseColorProps,
} from "../button/base-color"

import type {
	SideNavListProps,
} from "../side-nav-list/side-nav-list-props"

import type {
	SideNavListItemRef,
} from "./side-nav-list-item-ref"

export interface SideNavListItemProps extends Omit<BoxProps, "children" | "style"> {
	text: string,
	Icon?: React.FunctionComponent<SvgProps>,
	buttonProps?: Omit<
		ButtonBaseColorProps,
		| "text"
		| "Icon"
		| "android_rippleEffectColor"
		| "colorStateStyle"
		| "nodes"
	>,
	/**
	 * A link associated to this list item as a menu.
	 * For web platform, a button will be wrapped by a `<a>` element internally.
	 * Otherwise, it will just rendering a button and will do nothing about the href.
	 * For non web platforms, should use the `buttonProps.onPress` prop with additional guard for non web platforms with `Platform.OS`.
	 * 
	 * You cannot use the `href` and `children` props at the same time. The `children` prop will be ignored if `href` present.
	 */
	href?: string,
	anchorProps?: Omit<React.ComponentProps<"a">, "children" | "href">,
	selected?: boolean,
	/**
	 * Fill children with another SideNavList component to render a sub menu list.
	 * 
	 * You cannot use the `href` and `children` props at the same time. The `children` prop will be ignored if `href` present.
	 */
	children?: React.ReactElement<SideNavListProps>,
	style?: ViewProps["style"],
	ref?: React.Ref<SideNavListItemRef>,
}
