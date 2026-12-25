const test = require("node:test");
const assert = require("node:assert");
const browserslist = require("browserslist");
const config = require("./index.js");

const browsers = browserslist(config);
const hasBrowser = (name) => browsers.some((b) => b.startsWith(`${name} `));

test("The configuration is a non-empty array of strings", () => {
	assert.ok(Array.isArray(config));
	assert.ok(config.length > 0);
	for (const item of config) {
		assert.strictEqual(typeof item, "string");
	}
});

test("The configuration resolves to at least one browser", () => {
	assert.ok(browsers.length > 0);
});

test("The configuration includes all major engines", () => {
	for (const name of ["chrome", "edge", "firefox", "safari", "ios_saf", "and_chr"]) {
		assert.ok(hasBrowser(name), `expected ${name} to be included`);
	}
});

test("The configuration includes the current Firefox ESR", () => {
	for (const esr of browserslist("Firefox ESR")) {
		assert.ok(browsers.includes(esr), `expected ${esr} to be included`);
	}
});

test("The configuration excludes Internet Explorer and Opera Mini", () => {
	assert.ok(!hasBrowser("ie"), "IE must not be included");
	assert.ok(!hasBrowser("op_mini"), "Opera Mini must not be included");
});

test("The configuration covers at least 90% of users in Germany", () => {
	const coverage = browserslist.coverage(browsers, "DE");
	assert.ok(coverage >= 90, `coverage in DE is only ${coverage.toFixed(1)}%`);
});
