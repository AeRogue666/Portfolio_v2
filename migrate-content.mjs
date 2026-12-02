import fs from "node:fs/promises";
import path from "node:path";

const CONTENT_DIR = path.resolve("content");
const LOCALES = ["fr", "en"];

async function walk(dir) {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (dir === CONTENT_DIR && LOCALES.includes(entry.name)) continue;
      files.push(...(await walk(fullPath)));
    } else if (entry.isFile() && entry.name.endsWith(".md")) {
      files.push(fullPath);
    }
  }
  return files;
}

async function removeEmptyDirs(dir) {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  for (const entry of entries) {
    if (entry.isDirectory()) {
      const fullPath = path.join(dir, entry.name);
      if (dir === CONTENT_DIR && LOCALES.includes(entry.name)) continue;
      await removeEmptyDirs(fullPath);
    }
  }
  const remaining = await fs.readdir(dir);
  if (remaining.length === 0 && dir !== CONTENT_DIR) {
    await fs.rmdir(dir);
  }
}

async function migrate() {
  const mdFiles = await walk(CONTENT_DIR);
  let movedCount = 0;

  for (const filePath of mdFiles) {
    const relPath = path.relative(CONTENT_DIR, filePath);
    const parsed = path.parse(relPath);

    if (LOCALES.includes(parsed.name) && parsed.dir) {
      const locale = parsed.name;
      const targetPath = path.join(CONTENT_DIR, locale, `${parsed.dir}.md`);

      await fs.mkdir(path.dirname(targetPath), { recursive: true });
      await fs.rename(filePath, targetPath);
      console.log(`${relPath} -> ${path.relative(CONTENT_DIR, targetPath)}`);
      movedCount++;
    } else if (LOCALES.includes(parsed.name) && !parsed.dir) {
      const locale = parsed.name;
      const targetPath = path.join(CONTENT_DIR, locale, "index.md");

      await fs.mkdir(path.dirname(targetPath), { recursive: true });
      await fs.rename(filePath, targetPath);
      console.log(`${relPath} -> ${path.relative(CONTENT_DIR, targetPath)}`);
      movedCount++;
    } else {
      console.log(`Ignoré (non localisé) : ${relPath}`);
    }
  }

  await removeEmptyDirs(CONTENT_DIR);
  console.log(`\n Migration terminé : ${movedCount} fichiers déplacés.`);
}

migrate().catch((err) => {
  console.log("Erreur pendant la migration :", err);
  process.exit(1);
});
