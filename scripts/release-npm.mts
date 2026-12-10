#!/usr/bin/env bun

import * as node_childProcess from "node:child_process"
import * as node_fs from "node:fs"
import * as node_path from "node:path"

import SemverPrerelease from "semver/functions/prerelease.js"

const
	root =
		node_path.join(import.meta.dirname, ".."),

	/**
	 * https://docs.github.com/en/actions/reference/workflows-and-actions/variables
	 */
	isCI =
		process.env.CI === "true"

function packPackage(
	{
		packageJson,
		packagePath,
	}: {
		packageJson: typeof import("../packages/carbon-react-native/package.json"),
		packagePath: string,
	},
): string {

	const packageJsonPath = node_path.join(packagePath, "package.json")
	let isPackageJsonModified = false

	// apply the publishConfig in the package.json
	// since this PNPM feature is not supported in Bun package manager
	if(packageJson.publishConfig) {
		isPackageJsonModified = true
		const newPackageJson = { ...packageJson, ...packageJson.publishConfig }
		// @ts-expect-error remove publishConfig property
		delete newPackageJson.publishConfig
		node_fs.writeFileSync(
			packageJsonPath,
			JSON.stringify(newPackageJson, null, "\t"),
			"utf8",
		)
	}

	node_childProcess.execSync(
		"bun pm pack",
		{
			cwd: packagePath,
			stdio: "inherit",
		},
	)

	// restore the original package.json in local environment
	if(isPackageJsonModified && !isCI) {
		node_fs.writeFileSync(
			packageJsonPath,
			JSON.stringify(packageJson, null, "\t"),
			"utf8",
		)
	}

	return packageJson.name.replace("@audira/", "audira-")
		+ `-${packageJson.version}`
		+ ".tgz"

}

function publishPackage(
	name:
		| "carbon-react-native"
		| "carbon-react-native-elements",
) {

	const
		packagePath =
			node_path.join(root, "packages", name),

		packageJson =
			require(`../packages/${name}/package.json`) as typeof import("../packages/carbon-react-native/package.json"),

		tarballFilename =
			packPackage({
				packageJson,
				packagePath,
			})

	let publishCommand =
		"npm publish"
			+ ` ./${tarballFilename}`
			+ " --access public"

	if(!isCI) {
		publishCommand += " --dry-run"
	}

	const prereleaseTag = SemverPrerelease(packageJson.version)
	if(typeof prereleaseTag?.[0] == "string") {
		publishCommand += ` --tag ${prereleaseTag[0]}`
	}

	node_childProcess.execSync(
		publishCommand,
		{
			cwd: packagePath,
			stdio: "inherit",
		},
	)

}

publishPackage("carbon-react-native-elements")
publishPackage("carbon-react-native")
