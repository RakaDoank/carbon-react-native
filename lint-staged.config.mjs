export default {
	/**
	 * @param {string[]} files
	 */
	"*.(ts|tsx|mts|js|mjs|cjs)": files => {
		// Filter the commited file that supposed to be ignored by ESLint

		const match = files.filter(file => {
			return !file.includes("storybook.requires.ts")
		})

		return `eslint --max-warnings=0 ${match.join(" ")}`
	},
}
