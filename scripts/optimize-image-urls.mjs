#!/usr/bin/env node
/**
 * optimize-image-urls.mjs — 把内容 md 里的图床原图 URL 换成 CDN 缩放变体
 *
 * 背景：产品/博客 md 的 image 字段给的是 bsg-i.nbxc.com 的原始 JPEG（实测 2000×3200 / 690 KB，
 * 最大 1.86 MB），但模板渲染时声明的是 width="800"（产品页）/ width="1200"（博客头图），
 * object-contain 或 object-cover 再裁一次 → 浏览器下载数倍于实际显示尺寸的像素。
 *
 * 图床支持「@<质量>Q_<宽度>w.<格式>」后缀（实测 312 张全部 200 + image/jpeg）：
 *   ...jpg                         690 099 B
 *   ...jpg@800w.jpg                55 888 B      （只裁宽）
 *   ...jpg@80Q_800w.jpg            32 750 B      （裁宽 + 质量 80）
 * 保持 .jpg 输出 = og:image 的 Content-Type 仍是 image/jpeg，社交预览零风险（不用 webp）。
 *
 * 宽度按模板声明的尺寸取，不猜：
 *   products  image: / images[]            → 800w  （模板 width="800"）
 *   blog      frontmatter image:（头图）    → 1200w （模板 width="1200"）
 *   blog      正文内配图                    → 800w  （prose 容器 max-w ~768px）
 *
 * 用法：
 *   node scripts/optimize-image-urls.mjs --dry     # 只看会改什么
 *   node scripts/optimize-image-urls.mjs --write   # 实改
 */
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const CONTENT = path.join(ROOT, 'src', 'content');
const HOST = 'https://bsg-i.nbxc.com/';
const WRITE = process.argv.includes('--write');

/** 匹配不带任何 @ 后缀的原图 URL */
const IMG_RE = /https:\/\/bsg-i\.nbxc\.com\/[^\s"'()\\]+?\.(?:jpg|jpeg|png)/g;

function walk(dir, out = []) {
  for (const name of fs.readdirSync(dir)) {
    const p = path.join(dir, name);
    const st = fs.statSync(p);
    if (st.isDirectory()) walk(p, out);
    else if (name.endsWith('.md')) out.push(p);
  }
  return out;
}

const files = walk(CONTENT);
let changedFiles = 0;
let changedUrls = 0;
const perKind = { products: 0, blog: 0 };
const seen = new Set();

for (const file of files) {
  const rel = path.relative(CONTENT, file);
  const kind = rel.split(path.sep)[0] === 'products' ? 'products' : 'blog';
  const lines = fs.readFileSync(file, 'utf8').split('\n');
  let touched = false;

  // 只处理 frontmatter 的 image: 行（博客头图用 1200w）与其余行（800w）
  let inFrontmatter = lines[0] === '---';
  const out = lines.map((line, idx) => {
    if (idx > 0 && line === '---') inFrontmatter = false;
    if (!line.includes(HOST)) return line;

    const isHero = inFrontmatter && /^image:\s*"/.test(line);
    const width = isHero && kind === 'blog' ? 1200 : 800;

    const next = line.replace(IMG_RE, (url) => {
      if (url.includes('@')) return url;
      const variant = `${url}@80Q_${width}w.jpg`;
      seen.add(variant);
      changedUrls += 1;
      return variant;
    });
    if (next !== line) touched = true;
    return next;
  });

  if (touched) {
    changedFiles += 1;
    perKind[kind] += 1;
    if (WRITE) fs.writeFileSync(file, out.join('\n'));
  }
}

console.log(`${WRITE ? '已写入' : 'dry-run'}`);
console.log(`  文件 ${changedFiles}（products ${perKind.products} / blog ${perKind.blog}）`);
console.log(`  URL 替换 ${changedUrls} 处 · 去重后 ${seen.size} 个唯一变体`);
