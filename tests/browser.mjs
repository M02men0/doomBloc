import { spawn } from "node:child_process";
import { mkdtempSync, writeFileSync, readFileSync, copyFileSync, mkdirSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { createServer } from "node:http";
import { once } from "node:events";
import assert from "node:assert/strict";

// Exercise the unpacked extension on loopback with only the match pattern changed.
const dir = mkdtempSync(join(tmpdir(), "doomBloc-"));
const ext = join(dir, "extension");
mkdirSync(ext);
const manifest = JSON.parse(readFileSync("manifest.json"));
const script = manifest.content_scripts[0];
assert.deepEqual(script.matches, ["https://www.youtube.com/*"]);
script.matches = ["http://127.0.0.1/*"];
writeFileSync(join(ext, "manifest.json"), JSON.stringify(manifest));
for (const file of [...script.js, ...script.css]) copyFileSync(file, join(ext, file));

const fixture = `
<ytd-rich-section-renderer><ytd-rich-shelf-renderer is-shorts></ytd-rich-shelf-renderer></ytd-rich-section-renderer>
<ytd-guide-entry-renderer><a href="/shorts">Clips</a></ytd-guide-entry-renderer>
<ytd-video-renderer><a id="thumbnail" href="/watch?v=12345678901"></a><a href="/shorts/12345678901">Description</a></ytd-video-renderer>
<script>
const hidden = el => getComputedStyle(el).display === "none";
const card = document.querySelector("ytd-video-renderer");
const thumb = card.firstElementChild;
const checks = [hidden(document.body.children[0]), hidden(document.body.children[1]), !hidden(card)];
thumb.href = "/shorts/12345678901";
checks.push(hidden(card));
thumb.href = "/watch?v=12345678901";
checks.push(!hidden(card));
for (let i=0;i<20;i++) {
  const shelf = document.body.appendChild(document.createElement("ytd-reel-shelf-renderer"));
  checks.push(hidden(shelf));
}
if (!checks.every(Boolean)) document.title = "FAIL " + checks;
else if (location.pathname === "/") history.pushState({}, "", "/shorts/abcdefgh_-1?t=12#abc");
else document.title = "RESULT " + location.pathname + location.search + location.hash;
</script>`;
const server = createServer((req,res) => {
  res.setHeader("Content-Type","text/html");
  res.end(fixture);
});
server.listen(0,"127.0.0.1");
await once(server,"listening");
try {
  for (const [path,expected] of [
    ["/shorts/abcdefgh_-1/?v=wrong", "/watch?v=abcdefgh_-1"],
    ["/", "/watch?t=12&v=abcdefgh_-1#abc"],
    ["/@creator/shorts", "/@creator/shorts"],
    ["/shorts/bad", "/shorts/bad"]
  ]) {
    const child = spawn(process.env.CHROMIUM || "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
      ["--headless", "--no-first-run", "--no-default-browser-check", "--disable-background-networking",
       "--user-data-dir="+join(dir,"profile"), "--load-extension="+ext, "--dump-dom",
       "--virtual-time-budget=1500", "http://127.0.0.1:"+server.address().port+path],
      {windowsHide:true,timeout:20000});
    let html="", errors="";
    child.stdout.on("data", d=>html+=d);
    child.stderr.on("data", d=>errors+=d);
    const [code] = await once(child,"close");
    assert.equal(code,0,errors);
    assert.equal(html.match(/<title>(.*?)<\/title>/)?.[1].replaceAll("&amp;","&"), "RESULT "+expected, html.slice(0,450));
    console.log("PASS", path);
  }
} finally {
  server.close();
  rmSync(dir,{recursive:true,force:true,maxRetries:5});
}
