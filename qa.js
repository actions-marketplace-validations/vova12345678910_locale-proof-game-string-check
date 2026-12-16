// Shared by the browser checker and the Node release gate.
function flatten(value, path = "", out = new Map()) {
  if (value !== null && typeof value === "object") {
    for (const [key, child] of Object.entries(value)) {
      const escaped = key.replaceAll("~", "~0").replaceAll("/", "~1");
      flatten(child, path + "/" + escaped, out);
    }
  } else {
    out.set(path, value);
  }
  return out;
}
function tokens(text) {
  const clean = text.replace(/%%|\{\{|\}\}/g, "");
  const braces = clean.match(/\{(?:[A-Za-z_]\w*|\d+)(?:[:,][^{}]+)?\}/g) || [];
  const formats = clean.match(/%(?:\d+\$)?[-+ 0#]*\d*(?:\.\d+)?[sdifuxX]/g) || [];
  const positional = formats.filter(s => /^%\d+\$/.test(s)).sort();
  const sequential = formats.filter(s => !/^%\d+\$/.test(s));
  return JSON.stringify([braces.sort(), positional, sequential]);
}
function compareContainers(source, target, issues, path = "") {
  if (!source || !target || typeof source !== "object" || typeof target !== "object") return;
  if (Array.isArray(source) !== Array.isArray(target)) {
    issues.push({key:path, rule:"container", detail:"Keep arrays and objects distinct."});
    return;
  }
  for (const key of Object.keys(source)) {
    if (Object.prototype.hasOwnProperty.call(target, key)) {
      compareContainers(source[key], target[key], issues,
        path + "/" + key.replaceAll("~", "~0").replaceAll("/", "~1"));
    }
  }
}
function audit(source, target) {
  for (const obj of [source,target]) {
    if (obj === null || typeof obj !== "object" || Array.isArray(obj))
      throw Error("The locale root must be a JSON object.");
  }
  const base = flatten(source), locale = flatten(target), issues = [];
  compareContainers(source, target, issues);
  for (const [key, original] of base) {
    if (!locale.has(key)) { issues.push({key, rule:"missing", detail:"Add this source key."}); continue; }
    const translated = locale.get(key);
    if (typeof original !== typeof translated || (original === null) !== (translated === null))
      issues.push({key, rule:"type", detail:"Match the source value type."});
    else if (typeof original === "string") {
      if (original.trim() && !translated.trim()) issues.push({key,rule:"empty",detail:"Supply a translation."});
      if (tokens(original) !== tokens(translated))
        issues.push({key,rule:"placeholder",detail:"Expected " + tokens(original) + ", found " + tokens(translated)});
    }
  }
  for (const key of locale.keys()) if (!base.has(key))
    issues.push({key,rule:"extra",detail:"Check whether this key is obsolete."});
  return {keys:base.size,issues};
}
if (typeof module !== "undefined") module.exports = {audit};
