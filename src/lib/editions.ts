// Every live RnD Tax Workbench edition with its current installer links, built from src/data/site.ts.
// Used by Dr Spark on /workbench/ and published at /workbench-downloads.json for the rdinnovate.com
// home page, so a version bump in site.ts updates every download link in one go.
import { site, workbench as w, workbenchNz as nz, workbenchUk as uk, workbenchCa as ca } from '../data/site';

export type Edition = {
  key: 'au' | 'nz' | 'uk' | 'ca'; label: string; page: string; signedWin: boolean;
  macArm: string; macIntel: string; win: string; linux: string; deb: string; rpm: string;
};

const rel = (repo: string, v: string) => `https://github.com/${repo}/releases/download/v${v}`;

/** pagePrefix: '' for anchors on /workbench/ itself, or an absolute URL for other sites. */
export function workbenchEditions(pagePrefix = ''): Edition[] {
  const base = rel(w.repo, w.version), winBase = rel(w.repo, w.winVersion);
  const nzB = rel(nz.repo, nz.version), ukB = rel(uk.repo, uk.version), caB = rel(ca.repo, ca.version);
  const out: Edition[] = [
    { key: 'au', label: 'Australia', page: `${pagePrefix}#au`, signedWin: w.signedWin,
      macArm: `${base}/${w.macArm}`, macIntel: `${base}/${w.macX64}`, win: w.windows ? `${winBase}/${w.windows}` : '',
      linux: w.linux ? `${base}/${w.linux}` : '', deb: `${base}/${w.linuxDeb}`, rpm: `${base}/${w.linuxRpm}` },
  ];
  if (nz.live) out.push({ key: 'nz', label: 'New Zealand', page: `${pagePrefix}#nz`, signedWin: nz.signedWin,
    macArm: `${nzB}/${nz.macArm}`, macIntel: `${nzB}/${nz.macX64}`, win: `${nzB}/${nz.windows}`,
    linux: `${nzB}/${nz.linuxAppImage}`, deb: `${nzB}/${nz.linuxDeb}`, rpm: `${nzB}/${nz.linuxRpm}` });
  if (uk.live) out.push({ key: 'uk', label: 'UK', page: `${pagePrefix}#uk`, signedWin: uk.signedWin,
    macArm: `${ukB}/${uk.macArm}`, macIntel: `${ukB}/${uk.macX64}`, win: `${ukB}/${uk.windows}`,
    linux: `${ukB}/${uk.linuxAppImage}`, deb: `${ukB}/${uk.linuxDeb}`, rpm: `${ukB}/${uk.linuxRpm}` });
  if (ca.live) out.push({ key: 'ca', label: 'Canada', page: `${site.url}/workbench-canada/?lang=en`, signedWin: ca.signedWin,
    macArm: `${caB}/${ca.macArm}`, macIntel: `${caB}/${ca.macX64}`, win: `${caB}/${ca.windows}`,
    linux: `${caB}/${ca.linuxAppImage}`, deb: `${caB}/${ca.linuxDeb}`, rpm: `${caB}/${ca.linuxRpm}` });
  return out;
}
