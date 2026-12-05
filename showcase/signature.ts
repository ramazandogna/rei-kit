/**
 * The author's signature, in the two places a curious reader looks: the top
 * of the page source and the developer console.
 *
 * - Source: `scripts/prerender-showcase.mjs` puts `signatureComment()` right
 *   after the doctype of every HTML file it leaves in `dist-showcase/`, once
 *   the build has finished, so nothing minifies the monogram out of shape.
 * - Console: `main.ts` calls `printSignature()` once, in the browser.
 *
 * The comment writes the address with "[ at ]", the way the footer does: a
 * page source is exactly what a scraper reads. The console is not, so it
 * gets the address as is.
 *
 * No imports, so the Node script can load this file directly.
 */
const MONOGRAM = `
        .*FV$$MM$$VF*.
     .I$NMVFI*::*IFVMN$I.
    VNMF.            .FMNF
  *NNI  .:.....::.      INN*
 *NM.   *INNN$**FNN$F    .MN*
.NN.      MNNV   FNNN*    .NN
INF       MNN$  .$NN$.     VNI
VNI       MNNMF$NNV.       INV
INV       MNN$.VNNNF       VNI
.NN.      MNN$  :MNNM*    .NN
 *NM.   *IMNNMI:  VNNNV* .MN*
  *NNI   .    .        .INN*
    FNMF.            .IMNF
     .I$NMVFI*::*IFVMN$I.
        .*FV$$MM$$VF*.`

export const signature = {
  name: 'Ramazan Doğan',
  email: 'doganrmzn40@gmail.com',
  portfolio: 'https://ramazandogna.com',
  github: 'https://github.com/ramazandogna',
}

const INFO = [
  'R A M A Z A N   D O Ğ A N',
  '──────────────────────────────────────────',
  'rei-kit — designed & engineered by hand.',
  '',
  `  Mail       ${signature.email.replace('@', ' [ at ] ')}`,
  '  Portfolio  ramazandogna.com',
  '  GitHub     github.com/ramazandogna',
  '',
  '  Built with care, shipped with intent.',
]

/** The block for the top of every HTML file. */
export function signatureComment(): string {
  const body = ['', ...INFO, '', MONOGRAM.replace(/^\n/, '')]
    .join('\n')
    .split('\n')
    .map((line) => (line ? `  ${line}` : ''))
    .join('\n')
  return `<!--\n${body}\n\n-->`
}

/** Puts the comment right after the doctype. Running it twice changes nothing. */
export function signHtml(html: string): string {
  if (html.includes('R A M A Z A N')) return html
  return html.replace(/^<!doctype html>/i, (doctype) => `${doctype}\n${signatureComment()}`)
}

/** A styled greeting for anyone who opens the developer console. */
export function printSignature(): void {
  const mark =
    'color:#88C0D0;font-family:ui-monospace,Menlo,monospace;font-size:10px;line-height:1.1'
  const title = 'color:#ECEFF4;font:600 14px/1.6 ui-sans-serif,system-ui;letter-spacing:.25em'
  const text = 'color:#A9B4C6;font:12px/1.6 ui-sans-serif,system-ui'
  const link = 'color:#88C0D0;font:600 12px/1.6 ui-sans-serif,system-ui'
  console.log('%cRAMAZAN DOĞAN', title)
  console.log('%cCurious enough to read the source? Let’s talk.', text)
  console.log(`%cMail       %c${signature.email}`, text, link)
  console.log(`%cPortfolio  %c${signature.portfolio}`, text, link)
  console.log(`%cGitHub     %c${signature.github}`, text, link)
  console.log(`%c${MONOGRAM}`, mark)
}
