// Run after deployment. Without --submit this only checks the production site.
const origin = "https://hormazdaruwala.com";
const key = process.env.INDEXNOW_KEY;
const args = process.argv.slice(2);
const submit = args.includes("--submit");
const paths = [...new Set(args.filter((arg) => arg !== "--submit"))];
if (!paths.length || paths.some((path) => !/^\/(?:[a-z0-9-]+(?:\/[a-z0-9-]+)*)?$/.test(path))) {
  throw new Error("Pass the changed page paths, e.g. / /work/aiskool. Use --submit to send.");
}
if (!/^[a-f0-9]{48}$/.test(key ?? "")) throw new Error("Set the local INDEXNOW_KEY first.");

const options = () => ({ redirect: "error", signal: AbortSignal.timeout(20000) });
const verification = await fetch(`${origin}/${key}.txt`, options());
if (!verification.ok || (await verification.text()).trim() !== key) {
  throw new Error("Production does not serve this verification key. Check the deployment.");
}
const sitemap = await fetch(`${origin}/sitemap.xml`, options());
if (!sitemap.ok) throw new Error("Cannot verify the production sitemap.");
const xml = await sitemap.text();
const urlList = paths.map((path) => origin + path);
for (const url of urlList) {
  if (!xml.includes(`<loc>${url}</loc>`)) throw new Error(`Missing from the sitemap: ${url}`);
  const res = await fetch(url, { ...options(), method: "HEAD" });
  if (res.status !== 200 || /noindex/i.test(res.headers.get("X-Robots-Tag") ?? "")) {
    throw new Error(`Review the live page before submitting: ${url}`);
  }
}
console.log("Verified live URLs", urlList);
if (submit) {
  const result = await fetch("https://api.indexnow.org/indexnow", {
    ...options(),
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host: new URL(origin).hostname, key, urlList }),
  });
  console.log("IndexNow HTTP status", result.status);
  if (![200, 202].includes(result.status)) process.exitCode = 1;
}
