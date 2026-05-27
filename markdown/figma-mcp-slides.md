# Figma MCP Server — What Worked and What Didn't

## Supported on FRAME nodes
- `resize(width, height)`
- `x`, `y` (direct property assignment)
- `name` (direct property assignment)
- `fills` (array of fill objects)
- `cornerRadius` (direct property assignment)
- `appendChild(child)`

## Supported on RECTANGLE nodes
- `resize(width, height)`
- `x`, `y` (direct property assignment)
- `fills` (array of fill objects)
- `cornerRadius` (direct property assignment)
- `appendChild(child)`

## Supported on TEXT nodes
- `characters` (direct property assignment)
- `fontSize` (direct property assignment)
- `fills` (array of fill objects)
- `x`, `y` (direct property assignment)
- `appendChild(child)`
- `loadFontAsync({ family, style })` — fonts can be loaded but NOT set via `fontFamily`

## General supported features
- `figma.createFrame()`, `figma.createRectangle()`, `figma.createText()` — all supported
- `figma.currentPage` — supported (not `page.pages`)
- `create_new_file` tool for creating new Figma Design files
- Color normalization: hex #AABBCC → `{ type: 'SOLID', color: { r: R/255, g: G/255, b: B/255 } }` (floats 0-1)

## NOT supported (common errors)
- `fontFamily` — not a writable property on TEXT nodes (read-only)
- `fontWeight` — read-only property on TEXT nodes
- `moveBy(x, y)` — not a property on TEXT or RECTANGLE nodes
- `canvasZoom` — not a property on PAGE nodes
- `alert()` — not defined in the Figma MCP sandbox (ReferenceError)
- `createPageAsync()` — not supported
- `page.pages` property — not supported, use `figma.currentPage`
- `layoutAlign` / `layoutAlignStretch` — not supported on FRAME nodes
- `primaryAxisSpacing` — not supported on FRAME nodes (no auto-layout)

## Workarounds discovered
- Use direct `t.x = x; t.y = y;` instead of `t.moveBy(x, y)`
- Use `String.fromCharCode(8226)` for bullet characters (avoid UTF-8 encoding issues)
- Apply fonts and weights globally in Figma UI after script execution (one-time manual step)
- Omit `alert()` — use no return value or logging instead

## Color palette used (Calm Kitchen)
- Cream (background): #F7F0E3 → `{ r: 0.969, g: 0.941, b: 0.890 }`
- Dark (text): #2E2E2E → `{ r: 0.180, g: 0.180, b: 0.180 }`
- Accent brown: #A66B38 → `{ r: 0.651, g: 0.420, b: 0.220 }`
- White: #FFFFFF → `{ r: 1.0, g: 1.0, b: 1.0 }`
- Off-white/gray: #716F56 → `{ r: 0.447, g: 0.435, b: 0.337 }`
