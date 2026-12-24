#!/usr/bin/env bun

import * as node_childProcess from "node:child_process"
import * as node_fs from "node:fs"
import * as node_path from "node:path"

import SemverValid from "semver/functions/valid.js"

import yargs from "yargs"
import * as YargsHelpers from "yargs/helpers"

const
	root =
		node_path.join(import.meta.dirname, ".."),

	/**
	 * https://docs.github.com/en/actions/reference/workflows-and-actions/variables
	 */
	isCI =
		process.env.CI === "true"

/**
 * Before running this function or this script to packing the target package,
 * run the `bunx @packages-builder/<target-package>` first
 * to build the library (react-native-bob-builder), and copy
 * some necessary files.
 */
export function packPackage(
	pkg:
		| "carbon-react-native"
		| "carbon-react-native-elements",
	semver: string,
): string {

	const
		packagePath =
			node_path.join(root, "packages", pkg),

		packageJsonPath =
			node_path.join(packagePath, "package.json"),

		originalPackageJson =
			JSON.parse(
				node_fs.readFileSync(packageJsonPath, "utf8"),
			) as typeof import("../packages/carbon-react-native/package.json")

	const packageJson = {
		...originalPackageJson,
		// apply the publishConfig in the package.json
		// since this PNPM feature is not supported in Bun package manager
		...originalPackageJson.publishConfig,
		version: semver,
	}

	if(packageJson.publishConfig) {
		// @ts-expect-error remove publishConfig property
		delete packageJson.publishConfig
	}

	node_fs.writeFileSync(
		packageJsonPath,
		JSON.stringify(packageJson),
		"utf8",
	)

	node_childProcess.execSync(
		"bun pm pack",
		{
			cwd: packagePath,
			stdio: "inherit",
		},
	)

	// restore the original package.json in local environment
	if(!isCI) {
		node_fs.writeFileSync(
			packageJsonPath,
			JSON.stringify(originalPackageJson, null, "\t"),
			"utf8",
		)
	}

	return packageJson.name.replace("@audira/", "audira-")
		+ `-${packageJson.version}`
		+ ".tgz"

}

if(import.meta.main) {
	const argv = yargs(YargsHelpers.hideBin(process.argv))
		.options({
			"package": {
				type: "string",
				description: "Package to be pack",
			},
			"semver": {
				type: "string",
				description: "Package semver with or without the leading v",
			},
		})
		.help()
		.demandOption(["package", "semver"])
		.parseSync()

	if(argv.package !== "carbon-react-native" && argv.package !== "carbon-react-native-elements") {
		throw new Error(`${argv.package} is unknown package`)
	}

	let semver = argv.semver
	if(semver.startsWith("v")) {
		// remove the leading v
		semver = semver.slice(1)
	}
	if(!SemverValid(semver)) {
		throw new Error(`Version "${semver}" is not a valid semver`)
	}

	packPackage(argv.package, semver)
}
