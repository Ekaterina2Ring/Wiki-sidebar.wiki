#!/usr/bin/env node
/**
 * Generate GitHub Wiki sidebar with collapsible sections based on file naming hierarchy.
 * Files are named with underscores as separators (e.g., Connectors_Salesforce_OAuth.md)
 */

const fs = require('fs');
const path = require('path');

const AUTO_NAV_START = '<!-- AUTO-NAV START -->';
const AUTO_NAV_END = '<!-- AUTO-NAV END -->';

function buildHierarchy(files) {
	const tree = {};
	const pageNames = new Set(
		files
			.filter(f => f.endsWith('.md'))
			.map(f => f.slice(0, -3))
			.filter(name => name !== '_Sidebar' && name !== '_Footer' && name !== 'Home')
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

function getDisplayNameFromPath(nodePath) {
	const lastPart = nodePath.split('_').slice(-1)[0];
	return lastPart.replace(/-/g, ' ');
}

function sortTreeItems(tree, orderList) {
	return Object.entries(tree).sort((a, b) => {
		const aKey = a[0];
		const bKey = b[0];

		if (orderList.length > 0) {
			const aIndex = orderList.indexOf(aKey);
			const bIndex = orderList.indexOf(bKey);
			if (aIndex !== -1 && bIndex !== -1) return aIndex - bIndex;
			if (aIndex !== -1) return -1;
			if (bIndex !== -1) return 1;
		}

		return aKey.localeCompare(bKey);
	});
}

function flattenPagesInDisplayOrder(tree, orderList) {
	const result = [];
	const items = sortTreeItems(tree, orderList);
	for (const [nodePath, node] of items) {
		if (node.hasPage) {
			result.push({
				path: nodePath,
				displayName: getDisplayNameFromPath(nodePath)
			});
		}
		if (Object.keys(node.children).length > 0) {
			result.push(...flattenPagesInDisplayOrder(node.children, orderList));
		}
	}
	return result;
}

function buildAutoNavBlock(prev, next) {
	const parts = [];
	if (prev) parts.push(`[← Prev: ${prev.displayName}](${prev.path})`);
	if (next) parts.push(`[Next: ${next.displayName} →](${next.path})`);

	return [
		AUTO_NAV_START,
		'---',
		parts.join(' | '),
		AUTO_NAV_END
	].join('\n');
}

function stripAutoNavBlock(markdown) {
	const navRegex = new RegExp(
		`\\n?${AUTO_NAV_START}[\\s\\S]*?${AUTO_NAV_END}\\n?`,
		'g'
	);
	return markdown.replace(navRegex, '').trimEnd();
}

function updatePageFooters(wikiDir, orderedPages) {
	const mdFiles = fs
		.readdirSync(wikiDir)
		.filter(f => f.endsWith('.md'))
		.filter(f => !['_Sidebar.md', '_Footer.md', 'Home.md'].includes(f));

	const byPath = new Map(orderedPages.map(p => [p.path, p]));

	for (const file of mdFiles) {
		const pagePath = file.slice(0, -3);
		if (!byPath.has(pagePath)) continue;

		const currentIndex = orderedPages.findIndex(p => p.path === pagePath);
		const prev = currentIndex > 0 ? orderedPages[currentIndex - 1] : null;
		const next = currentIndex >= 0 && currentIndex < orderedPages.length - 1 ? orderedPages[currentIndex + 1] : null;

		const filePath = path.join(wikiDir, file);
		const original = fs.readFileSync(filePath, 'utf-8');
		const withoutNav = stripAutoNavBlock(original);

		// If there's neither prev nor next (single page), just strip existing nav.
		const updated = (prev || next)
			? `${withoutNav}\n\n${buildAutoNavBlock(prev, next)}\n`
			: `${withoutNav}\n`;

		if (updated !== original) {
			fs.writeFileSync(filePath, updated, 'utf-8');
		}
	}
}

function generateMarkdown(tree, indent = 0, orderList = []) {
	const lines = [];
	const indentStr = '  '.repeat(indent);

	// Sort items: .order if provided, otherwise alphabetical
	const items = sortTreeItems(tree, orderList);

	for (let index = 0; index < items.length; index++) {
		const [path, node] = items[index];

		// Separator between top-level sections (Admin Guide | Connectors | ...)
		if (indent === 0 && index > 0) {
			lines.push('<hr>');
		}

		const displayName = node.name.replace(/-/g, ' ');
		const hasChildren = Object.keys(node.children).length > 0;
		const summary = node.hasPage ? displayName : `<a href="${path}">${displayName}</a>`;

		if (hasChildren) {
			if (indent === 0) {
				// Top-level groups: no <li> wrapper at all
				lines.push(`${indentStr}<details open>`);
				lines.push(`${indentStr}<summary>${summary}</summary>`);
				lines.push(`${indentStr}<ul>`);

				const childLines = generateMarkdown(node.children, indent + 1, orderList);
				lines.push(...childLines);

				lines.push(`${indentStr}</ul>`);
				lines.push(`${indentStr}</details>`);
			} else {
				// Nested groups: keep inside a list, but hide the bullet dot for the group wrapper
				lines.push(`${indentStr}<li><details>`);
				lines.push(`${indentStr}  <summary>${summary}</summary>`);
				lines.push(`${indentStr}  <ul>`);

				const childLines = generateMarkdown(node.children, indent + 2, orderList);
				lines.push(...childLines);

				lines.push(`${indentStr}  </ul>`);
				lines.push(`${indentStr}</details></li>`);
			}
		} else {
			if (indent === 0) {
				// Top-level leaf: no <li>
				lines.push(`${indentStr}<a href="${path}">${displayName}</a>`);
			} else {
				// Leaf node - regular list
				lines.push(`${indentStr}<li><a href="${path}">${displayName}</a></li>`);
			}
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

	// Generate hierarchical content (top-level has no <ul>/<li>)
	const contentLines = generateMarkdown(tree, 0, orderList);
	lines.push(...contentLines);

	return lines.join('\n');
}

function parseArgs(argv) {
	const args = argv.slice(2);
	const updateFooters = args.includes('--update-footers');
	const dirArg = args.find(a => !a.startsWith('--'));
	return { wikiDir: dirArg, updateFooters };
}

function main() {
	const { wikiDir: argDir, updateFooters } = parseArgs(process.argv);
	const wikiDir = argDir || __dirname;

	// Generate sidebar
	const sidebarContent = generateSidebar(wikiDir);

	if (updateFooters) {
		const files = fs.readdirSync(wikiDir).filter(f => f.endsWith('.md'));
		const orderList = loadOrderFile(wikiDir);
		const tree = buildHierarchy(files);
		const orderedPages = flattenPagesInDisplayOrder(tree, orderList);
		updatePageFooters(wikiDir, orderedPages);
	}

	// Write to _Sidebar.md
	const sidebarFile = path.join(wikiDir, '_Sidebar.md');

	// Backup existing sidebar
	if (fs.existsSync(sidebarFile)) {
		const backupFile = path.join(wikiDir, '_Sidebar.md.backup');
		fs.copyFileSync(sidebarFile, backupFile);
	}

	// Write new sidebar
	fs.writeFileSync(sidebarFile, sidebarContent, 'utf-8');
}

if (require.main === module) {
	main();
}

module.exports = { generateSidebar };
