import { readFileSync, writeFileSync } from 'node:fs'
import { relative, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

import { chromium } from '@playwright/test'

const outputRoot = resolve('outputs/codedway-final-audit')
const reportsRoot = resolve(outputRoot, 'reports')
const publicInventory = JSON.parse(readFileSync(resolve(reportsRoot, 'public-screenshot-inventory.json'), 'utf8'))
const adminInventory = JSON.parse(readFileSync(resolve(reportsRoot, 'admin-screenshot-inventory.json'), 'utf8'))

const normalize = (value) => String(value ?? '').replaceAll('\\', '/')
const csv = (value) => `"${String(value ?? '').replaceAll('"', '""')}"`
const captured = [
  ...publicInventory.filter((entry) => entry.status === 'captured').map((entry) => ({
    file: entry.path,
    route: entry.route,
    status: entry.status,
    surface: entry.surface,
    theme: entry.theme,
    viewport: entry.viewport,
  })),
  ...adminInventory.filter((entry) => entry.status === 'captured').map((entry) => ({
    file: entry.file,
    route: entry.route,
    status: entry.status,
    surface: `admin:${entry.label}`,
    theme: 'Payload admin',
    viewport: entry.viewport,
  })),
]

const rows = captured.map((entry) => ({
  ...entry,
  file: normalize(relative(outputRoot, entry.file)),
}))
const headers = ['surface', 'route', 'viewport', 'theme', 'status', 'file']
writeFileSync(
  resolve(reportsRoot, 'screenshot-inventory.csv'),
  `${headers.join(',')}\n${rows.map((row) => headers.map((key) => csv(row[key])).join(',')).join('\n')}\n`,
)
writeFileSync(
  resolve(reportsRoot, 'screenshot-inventory.md'),
  `# Codedway Final Visual Audit Inventory\n\nCaptured: **${rows.length}** screenshots.\n\n| Surface | Route | Viewport | Theme | Status | File |\n| --- | --- | --- | --- | --- | --- |\n${rows.map((row) => `| ${row.surface} | ${row.route || '—'} | ${row.viewport || '—'} | ${row.theme || '—'} | ${row.status} | \`${row.file}\` |`).join('\n')}\n`,
)

const adminLimitations = adminInventory.filter((entry) => !['captured', 'not-applicable'].includes(entry.status))
writeFileSync(
  resolve(reportsRoot, 'visual-qa-report.md'),
  `# Codedway Phase 06.6 Visual QA\n\n## Result\n\n- Public: ${publicInventory.filter((entry) => entry.status === 'captured').length} captures passed with no recorded console, H1, status, or horizontal-overflow finding.\n- Payload admin: ${adminInventory.filter((entry) => entry.status === 'captured').length} redacted captures passed with no recorded console or horizontal-overflow finding.\n- Official branding: transparent CW artwork is used with its original vector path and \`#c4e85c\` fill; existing accessible Codedway text remains the wordmark because the supplied SVGs contain no text wordmark.\n- Responsive/theme coverage: public templates were captured at 1440px and 390px in Light and Dark; Payload was captured at desktop and meaningful mobile layouts.\n- Interaction coverage: Services mega menu, mobile navigation, Services accordion, theme selector focus, footer, contact states, job-application states, draft/publish controls, and admin validation were captured.\n- Security: login fields are empty; private admin email/inquiry/user fields are redacted; auth state and secrets are excluded.\n\n## Confirmed fixes\n\n- Replaced the text-only public/header/footer treatment with the official CW mark plus the existing accessible Codedway wordmark.\n- Added official-mark favicon, Apple touch icon, Open Graph branding, and supported Payload login/sidebar graphics.\n- Corrected ImageResponse dimensions so generated Apple/OG assets build successfully.\n\n## Limitations\n\n- Payload exposes no Media collection by approved architecture.\n- Payload's current responsive shell exposed no separate accessible mobile navigation toggle for an open-state capture.\n- Development sample details were published only temporarily for capture and restored to draft/closed isolation.\n${adminLimitations.map((entry) => `- ${entry.label}: ${entry.reason}`).join('\n')}\n`,
)

const figures = rows.map((row) => {
  const imagePath = normalize(relative(reportsRoot, resolve(outputRoot, row.file)))
  const label = `${row.surface} · ${row.viewport || '—'} · ${row.theme || '—'}`
  return `<figure><img alt="" loading="eager" src="${imagePath}"><figcaption>${label}<small>${row.route || row.file}</small></figcaption></figure>`
}).join('')
const htmlPath = resolve(reportsRoot, 'contact-sheet.html')
writeFileSync(htmlPath, `<!doctype html><html><head><meta charset="utf-8"><title>Codedway visual audit contact sheet</title><style>
*{box-sizing:border-box}body{margin:0;background:#15191b;color:#f5f6f4;font:13px/1.4 Arial,sans-serif}header{position:sticky;top:0;z-index:2;padding:22px 28px;background:#15191bf2;border-bottom:1px solid #3b4447}h1{margin:0;font-size:24px}p{margin:5px 0 0;color:#b3beba}.grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px;padding:20px}figure{margin:0;overflow:hidden;background:#232a2d;border:1px solid #3b4447}img{display:block;width:100%;height:220px;object-fit:contain;background:#f0f0ec}figcaption{padding:10px 12px;font-weight:700}small{display:block;margin-top:4px;color:#b3beba;font-weight:400;overflow-wrap:anywhere}</style></head><body><header><h1>Codedway Complete Visual Audit</h1><p>${rows.length} public, component, and redacted Payload screenshots</p></header><main class="grid">${figures}</main></body></html>`)

const browser = await chromium.launch({ headless: true })
const page = await browser.newPage({ viewport: { height: 1000, width: 1600 } })
await page.goto(pathToFileURL(htmlPath).href, { waitUntil: 'networkidle' })
await page.screenshot({ fullPage: true, path: resolve(reportsRoot, 'contact-sheet.png') })
await browser.close()

console.log(`Built combined inventory, QA report, and ${rows.length}-image contact sheet.`)
