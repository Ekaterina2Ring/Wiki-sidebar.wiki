#!/usr/bin/env node
/**
 * Generate GitHub Wiki sidebar with collapsible sections based on file naming hierarchy.
 * Files are named with underscores as separators (e.g., Connectors_Salesforce_OAuth.md)
 */

const fs = require('fs');
const path = require('path');

function buildHierarchy(files) {
	const tree = {};
	const pageNames = new Set(
		files
			.filter(f => f.endsWith('.md'))
			.map(f => f.slice(0, -3))
			.filter(name => name !== '_Sidebar' && name !== 'Home')
	);

	for (const name of pageNames) {
		const parts = name.split('_');
		let current = tree;

		for (let i = 0; i < parts.length; i++) {
			const fullPath = parts.slice(0, i + 1).join('_');
			if (!current[fullPath]) {
				current[fullPath] = {
					name: parts[i],
					fullPath: fullPath,
					children: {},
					hasPage: false
				};
			}

			current[fullPath].hasPage = pageNames.has(fullPath);
			current = current[fullPath].children;
		}
	}

	return tree;
}

function formatLink(path) {
	// GitHub Wiki page links should be page names (no .md extension, no ./ prefix)
	return `${path}`;
}

function formatSummary(displayName, link, hasPage, hasChildren) {
	if (!hasPage) return displayName;

	// For nodes with children, keep it a normal link (blue/purple) but optionally remove underline.
	// GitHub Wiki often strips <style>, so use inline styles only.
	const styleAttr = hasChildren ? ' style="text-decoration: none;"' : '';
	return `<a href="${link}"${styleAttr}>${displayName}</a>`;
}

function generateMarkdown(tree, indent = 0, orderList = []) {
	const lines = [];
	const indentStr = '  '.repeat(indent);

	// Sort items: use orderList if provided, otherwise prioritize items with children
	const items = Object.entries(tree).sort((a, b) => {
		const aIndex = orderList.indexOf(a[0]);
		const bIndex = orderList.indexOf(b[0]);

		// If both are in orderList, use the order from the list
		if (aIndex !== -1 && bIndex !== -1) return aIndex - bIndex;
		// If only one is in orderList, prioritize it
		if (aIndex !== -1) return -1;
		if (bIndex !== -1) return 1;

		// Otherwise, use default sorting: prioritize items with children
		const aHasChildren = Object.keys(a[1].children).length > 0;
		const bHasChildren = Object.keys(b[1].children).length > 0;
		if (aHasChildren !== bHasChildren) return bHasChildren - aHasChildren;
		return a[0].localeCompare(b[0]);
	});

	for (let index = 0; index < items.length; index++) {
		const [path, node] = items[index];

		// Separator between first-level sections
		if (indent === 1 && index > 0) {
			lines.push(`${indentStr}<li style="list-style: none;"><hr></li>`);
		}

		const displayName = node.name.replace(/-/g, ' ');
		const hasChildren = Object.keys(node.children).length > 0;
		const link = formatLink(path);
		const summary = formatSummary(displayName, link, node.hasPage, hasChildren);

		if (hasChildren) {
			// Has children - render as a list item containing a collapsible section
			// Hide the bullet dot for collapsible items
			lines.push(`${indentStr}<li style="list-style: none;"><details>`);
			lines.push(`${indentStr}  <summary>${summary}</summary>`);
			lines.push(`${indentStr}  <ul>`);

			// Recursively add children
			const childLines = generateMarkdown(node.children, indent + 2, orderList);
			lines.push(...childLines);

			lines.push(`${indentStr}  </ul>`);
			lines.push(`${indentStr}</details></li>`);
		} else {
			// Leaf node - regular list item link
			lines.push(`${indentStr}<li><a href="${link}">${displayName}</a></li>`);
		}
	}

	return lines;
}

function loadOrderFile(wikiDir) {
	const orderFile = path.join(wikiDir, '.order');
	if (fs.existsSync(orderFile)) {
		const content = fs.readFileSync(orderFile, 'utf-8');
		return content
			.split('\n')
			.map(line => line.trim())
			.filter(line => line.length > 0);
	}
	return [];
}

function generateSidebar(wikiDir) {
	// Get all markdown files
	const files = fs.readdirSync(wikiDir)
		.filter(f => f.endsWith('.md'));

	// Load order file
	const orderList = loadOrderFile(wikiDir);

	// Build hierarchy
	const tree = buildHierarchy(files);

	// Start building sidebar
	const lines = [];

	// Generate hierarchical content (HTML list so <details> is also a list item)
	lines.push('<ul>');
	const contentLines = generateMarkdown(tree, 1, orderList);
	lines.push(...contentLines);
	lines.push('</ul>');

	return lines.join('\n');
}

function main() {
	const wikiDir = process.argv[2] || __dirname;

	console.log(`Scanning wiki directory: ${wikiDir}`);

	// Generate sidebar
	const sidebarContent = generateSidebar(wikiDir);

	// Write to _Sidebar.md
	const sidebarFile = path.join(wikiDir, '_Sidebar.md');

	// Backup existing sidebar
	if (fs.existsSync(sidebarFile)) {
		const backupFile = path.join(wikiDir, '_Sidebar.md.backup');
		fs.copyFileSync(sidebarFile, backupFile);
		console.log(`Backed up existing sidebar to ${backupFile}`);
	}

	// Write new sidebar
	fs.writeFileSync(sidebarFile, sidebarContent, 'utf-8');

	console.log(`Generated sidebar: ${sidebarFile}`);
	console.log(`Total lines: ${sidebarContent.split('\n').length}`);
}

if (require.main === module) {
	main();
}

module.exports = { generateSidebar };
