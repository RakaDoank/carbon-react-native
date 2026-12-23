#!/usr/bin/env bun

import * as node_fs from "node:fs"
import * as node_path from "node:path"

import SemverValid from "semver/functions/valid.js"

import {
	simpleGit,
} from "simple-git"

import yargs from "yargs"
import * as YargsHelpers from "yargs/helpers"

import {
	Paths,
} from "../_paths.mts"

import {
	safeSemverAsJsonProperty,
} from "./_safe-semver-as-json-property.mts"

async function main(
	pkg:
		| "carbon-react-native"
		| "carbon-react-native-elements",
	semver: string,
) {
	const git = simpleGit({ strict: true })

	const log = await git.log([
		"main",
		"--max-count=1",
		"--",
		"packages/carbon-react-native/src",
		"packages/carbon-react-native/package.json",
		"packages/carbon-react-native/README.md",
		"packages/carbon-react-native-elements/src",
		"packages/carbon-react-native-elements/package.json",
		"packages/carbon-react-native-elements/README.md",
		"scripts/pack-package.mts",
	])

	if(!log.latest) {
		throw new Error("Something unexpected to get latest GIT log")
	}

	const
		draftJsonPath =
			Paths.changelogDraftFile(pkg),

		draftJson =
			JSON.parse(
				node_fs.readFileSync(draftJsonPath, "utf8"),
			) as Record<string, Record<string, string>[]>,

		newDraftJson =
			{ ...draftJson },

		parsedSemver =
			safeSemverAsJsonProperty(semver)

	if(!newDraftJson[parsedSemver]) {
		newDraftJson[parsedSemver] = [log.latest as never]
	} else {
		newDraftJson[parsedSemver].unshift(log.latest as never)
	}

	node_fs.writeFileSync(
		node_path.join(draftJsonPath),
		JSON.stringify(newDraftJson, null, "\t") + "\n",
		"utf8",
	)

	// await git.add(`packages/${pkg}/.changelogs/next-draft.json`)
	// await git.commit("chore: add log to the draft")

	console.log("The file changes have been committed")
}

const argv = yargs(YargsHelpers.hideBin(process.argv))
	.options({
		"package": {
			type: "string",
			description: "Package to be release",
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

main(argv.package, semver)
