import { cp, mkdir, readdir, rm } from 'node:fs/promises';
import path from 'node:path';

const docsRoot = path.join(process.cwd(), 'content', 'docs');
const outputRoot = path.join(process.cwd(), 'public', 'generated-doc-assets');
const markdownExtensions = new Set(['.md', '.mdx']);

const walk = async (directory) => {
  const entries = await readdir(directory, { withFileTypes: true });
  const nestedFiles = await Promise.all(
    entries.map(async (entry) => {
      const fullPath = path.join(directory, entry.name);

      if (entry.isDirectory()) {
        return walk(fullPath);
      }

      return [fullPath];
    }),
  );

  return nestedFiles.flat();
};

const main = async () => {
  await rm(outputRoot, { recursive: true, force: true });
  await mkdir(outputRoot, { recursive: true });

  const sourceFiles = await walk(docsRoot);

  await Promise.all(
    sourceFiles.map(async (sourceFile) => {
      const extension = path.extname(sourceFile).toLowerCase();

      if (markdownExtensions.has(extension)) {
        return;
      }

      const relativePath = path.relative(docsRoot, sourceFile);
      const destinationFile = path.join(outputRoot, relativePath);
      const destinationDirectory = path.dirname(destinationFile);

      await mkdir(destinationDirectory, { recursive: true });
      await cp(sourceFile, destinationFile);
    }),
  );
};

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
