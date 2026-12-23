import * as node_childProcess from "node:child_process"

import SemverPrerelease from "semver/functions/prerelease.js"

import {
	Paths,
} from "../_paths.mts"

const isCI = process.env.CI === "true"

export function npm(
	data: {
		pkg:
			| "carbon-react-native"
			| "carbon-react-native-elements",
		semver: string,
		tarballFilename: string,
	},
) {

	let publishCommand =
		"npm publish"
			+ ` ./${data.tarballFilename}`
			+ " --access public"

	if(!isCI) {
		publishCommand += " --dry-run"
	}

	const prereleaseTag = SemverPrerelease(data.semver)
	if(typeof prereleaseTag?.[0] == "string") {
		publishCommand += ` --tag ${prereleaseTag[0]}`
	}

	node_childProcess.execSync(
		publishCommand,
		{
			cwd: Paths.package(data.pkg),
			stdio: "inherit",
		},
	)

}
