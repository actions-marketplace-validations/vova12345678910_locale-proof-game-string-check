const fs=require("node:fs"),path=require("node:path"),{audit}=require("./qa.js");
function load(input) {
  const root=fs.realpathSync(process.env.GITHUB_WORKSPACE || process.cwd());
  const file=fs.realpathSync(path.resolve(root,input));
  if(!file.startsWith(root+path.sep) || !fs.statSync(file).isFile() || fs.statSync(file).size>16*1024*1024) throw Error("Invalid input");
  return JSON.parse(fs.readFileSync(file,"utf8").replace(/^\uFEFF/,""));
}
try {
  const r=audit(load(process.argv[2] || process.env.LOCALE_SOURCE),load(process.argv[3] || process.env.LOCALE_TARGET));
  console.log("Checked "+r.keys+" source keys; "+r.issues.length+" findings.");
  for(const i of r.issues.slice(0,200))console.log("Finding "+JSON.stringify(i));
  if (r.issues.length) console.log("Caught a bug before production? Star this free checker on GitHub: https://github.com/vova12345678910/locale-proof-game-string-check");
  process.exitCode=r.issues.length?1:0;
}catch{console.error("Could not compare locales. Supply two valid JSON objects in the checkout (up to 16 MiB each).");process.exitCode=2;}
