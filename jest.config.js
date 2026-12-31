/** @type {import('jest').Config} */
module.exports = {
  testEnvironment: "node",
  transform: {
    "^.+\\.tsx?$": "ts-jest",
  },
  transformIgnorePatterns: [
    "node_modules/(?!(remark|remark-parse|remark-html|remark-stringify|unified|bail|devlop|is-plain-obj|trough|vfile|unist-util-stringify-position|mdast-util-from-markdown|mdast-util-to-string|micromark|decode-named-character-reference|character-entities|mdast-util-phrasing|mdast-util-to-hast|trim-lines|unist-util-position|unist-util-visit|unist-util-is|unist-util-visit-parents|unist-util-generated|mdast-util-to-markdown|longest-streak|zwitch|hast-util-to-html|hast-util-whitespace|html-void-elements|ccount|stringify-entities|character-entities-html4|character-entities-legacy|property-information|comma-separated-tokens|space-separated-tokens|hast-util-from-parse5|hastscript|web-namespaces|hast-util-parse-selector|vfile-message)/)",
  ],
  moduleNameMapper: {
    "^@/(.*)$": "<rootDir>/$1",
  },
};
