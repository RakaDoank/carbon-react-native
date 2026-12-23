#!/usr/bin/env bun

import * as node_fs from "node:fs"

import SemverValid from "semver/functions/valid.js"

import yargs from "yargs"
import * as YargsHelpers from "yargs/helpers"

import {
	Paths,
} from "../_paths.mts"

import {
	packPackage,
} from "../pack-package.mts"

import {
	github,
} from "./_github.mts"

import {
	npm,
} from "./_npm.mts"

if(!import.meta.main) {
	throw new Error("This file is supposed to be executed as a script")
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

let semver = argv.semver
if(semver.startsWith("v")) {
	// remove the leading v
	semver = semver.slice(1)
}
if(!SemverValid(semver)) {
	throw new Error(`Version "${semver}" is not a valid semver`)
}

if(argv.package !== "carbon-react-native" && argv.package !== "carbon-react-native-elements") {
	throw new Error(`${argv.package} is unknown package`)
}

if(!node_fs.existsSync(Paths.changelogFile(argv.package, semver))) {
	throw new Error(`A changelog file for ${argv.package} v${semver} was not found`)
}

const tarballFilename = packPackage(argv.package, semver)

npm({
	pkg: argv.package,
	semver,
	tarballFilename,
})

if(process.env.CI === "true") {
	github({
		pkg: argv.package,
		semver,
		tarballFilename,
	})
}
