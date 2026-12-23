import * as node_childProcess from "node:child_process"

import {
	Paths,
} from "../_paths.mts"

export function github(
	data: {
		pkg:
			| "carbon-react-native"
			| "carbon-react-native-elements",
		tarballFilename: string,
		semver: string,
	},
) {

	const gitTag = `${data.pkg}@${data.semver}`

	// Create GitHub Release
	node_childProcess.execSync(
		`gh release create ${gitTag}` +
			` --title ${gitTag}` +
			` --notes-file ./packages/${data.pkg}/.changelogs/v${data.semver}.md`,
		{
			cwd: Paths.workspaceRoot,
		},
	)

	// Upload the tarball
	node_childProcess.execSync(
		`gh release upload ${gitTag}` +
			` ./packages/${data.pkg}/${data.tarballFilename}` +
			` --clobber`,
		{
			cwd: Paths.workspaceRoot,
			stdio: "inherit",
		},
	)

}
