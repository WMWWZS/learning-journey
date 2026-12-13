#!/usr/bin/env node
/**
 * Linux 学习页数据生成器
 * 输入：docs/data/linux.json
 * 输出：docs/data/linux.js（页面读取）+ 给 docs/linux/index.html 的 script 加内容版本号
 *
 * 用法：node scripts/gen-linux.mjs（仓库根目录）
 */
import fs from "node:fs";
import { createHash } from "node:crypto";

const ROOT = process.cwd();
const read = p => fs.readFileSync(`${ROOT}/${p}`, "utf8");
const write = (p, s) => fs.writeFileSync(`${ROOT}/${p}`, s, "utf8");

const data = JSON.parse(read("docs/data/linux.json"));
write("docs/data/linux.js", "window.LINUX = " + JSON.stringify(data, null, 2) + ";\n");

const js = read("docs/data/linux.js");
const ver = createHash("sha256").update(js).digest("hex").slice(0, 8);
let html = read("docs/linux/index.html");
html = html.replace(
  /<script src="\.\.\/data\/linux\.js(\?v=[^"]*)?"><\/script>/,
  `<script src="../data/linux.js?v=${ver}"></script>`,
);
write("docs/linux/index.html", html);

console.log("generated docs/data/linux.js + versioned docs/linux/index.html");
