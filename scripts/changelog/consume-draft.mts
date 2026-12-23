#!/usr/bin/env bun

import * as node_fs from "node:fs"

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
	/**
	 * Without the leading "v"
	 */
	semver: string,
) {

	const git = simpleGit()

	const nextDraftJsonPath = Paths.changelogDraftFile(pkg)

	const nextDraftJson = JSON.parse(
		node_fs.readFileSync(
			nextDraftJsonPath,
			"utf8",
		),
	) as Record<string, Record<string, string>[]>

	const parsedSemver = safeSemverAsJsonProperty(semver)

	if(!nextDraftJson[parsedSemver]) {
		throw new Error(`There is no changelog for the v${semver}`)
	}

	let markdown = `# v${semver}`
	markdown += "\n"

	nextDraftJson[parsedSemver]?.forEach(log => {
		markdown += `\n- ${log.hash!.slice(0, 7)} @${log.author_name} — ${log.message}`
	})

	markdown += "\n" // add empty line at the end

	node_fs.writeFileSync(
		// node_path.join(packagesPath, pkg, ".changelogs", `v${semver}.md`),
		Paths.changelogFile(pkg, semver),
		markdown,
		"utf8",
	)

	delete nextDraftJson[parsedSemver]

	node_fs.writeFileSync(
		nextDraftJsonPath,
		JSON.stringify(nextDraftJson, null, "\t"),
		"utf8",
	)

	await git.add([
		`packages/${pkg}/.changelogs/next-draft.json`,
		`packages/${pkg}/.changelogs/v${semver}.md`,
	])
	await git.commit(`chore: consume changelog`)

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
