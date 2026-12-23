import * as node_path from "node:path"

const
	workspaceRoot =
		node_path.join(import.meta.dirname, ".."),

	packagesPath =
		node_path.join(workspaceRoot, "packages")

export const Paths = {

	workspaceRoot,

	package(
		pkg:
			| "carbon-react-native"
			| "carbon-react-native-elements",
	) {
		return node_path.join(packagesPath, pkg)
	},

	packageJson(
		pkg:
			| "carbon-react-native"
			| "carbon-react-native-elements",
	) {
		return node_path.join(this.package(pkg), "package.json")
	},

	changelogFile(
		pkg:
			| "carbon-react-native"
			| "carbon-react-native-elements",
		semver: string,
	) {
		return node_path.join(
			this.package(pkg),
			".changelogs",
			`v${semver}.md`,
		)
	},

	changelogDraftFile(
		pkg:
			| "carbon-react-native"
			| "carbon-react-native-elements",
	) {
		return node_path.join(this.package(pkg), ".changelogs", "next-draft.json")
	},

} as const
