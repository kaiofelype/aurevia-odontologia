#!/usr/bin/env node
/**
 * Converte as fotografias de `fotos-originais/` para JPG otimizado em `public/images/`
 * e gera `src/content/images.generated.ts` (dimensões + placeholder blur para next/image).
 *
 * Uso: npm run images            (lê ./fotos-originais)
 *      npm run images -- <pasta> (lê outra pasta)
 *
 * Os arquivos originais nunca são alterados.
 */
import { readdir, mkdir, writeFile, readFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import { IMAGES } from "./images.config.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const sourceDir = path.resolve(process.argv[2] ?? path.join(root, "fotos-originais"));
const outDir = path.join(root, "public", "images");
const manifestPath = path.join(root, "src", "content", "images.generated.ts");
const EXTENSIONS = [".png", ".jpg", ".jpeg", ".webp"];

const normalize = (s) => s.normalize("NFC").toLowerCase().trim();

async function main() {
  if (!existsSync(sourceDir)) throw new Error(`Pasta de origem não encontrada: ${sourceDir}`);
  await mkdir(outDir, { recursive: true });

  const files = await readdir(sourceDir);
  const byName = new Map(
    files
      .filter((f) => EXTENSIONS.includes(path.extname(f).toLowerCase()))
      .map((f) => [normalize(path.basename(f, path.extname(f))), f]),
  );

  // Mantém as entradas já geradas das fotos que não estão na pasta agora
  // (assim dá para atualizar uma foto por vez sem perder as outras).
  const manifest = {};
  if (existsSync(manifestPath)) {
    const prev = (await readFile(manifestPath, "utf8")).match(/IMAGE_DATA = (\{[\s\S]*\}) as const/);
    if (prev) Object.assign(manifest, JSON.parse(prev[1]));
  }
  // Descarta entradas de fotos que saíram da configuração
  const configured = new Set(IMAGES.map((img) => img.output.replace(/\.(jpg|png)$/, "")));
  for (const key of Object.keys(manifest)) if (!configured.has(key)) delete manifest[key];
  const report = [];
  const missing = [];

  for (const img of IMAGES) {
    const file = byName.get(normalize(img.source));
    if (!file) {
      missing.push(img.source);
      continue;
    }
    const input = path.join(sourceDir, file);
    const meta = await sharp(input).metadata();
    const key = img.output.replace(/\.(jpg|png)$/, "");

    // Recorte com fundo transparente (ex.: figura do hero): mantém a proporção
    // original, só reduz para a largura pedida e salva em PNG com alfa.
    if (img.alpha) {
      const height = Math.round((meta.height * img.width) / meta.width);
      await sharp(input)
        .resize(img.width, height, { kernel: sharp.kernel.lanczos3 })
        .toColorspace("srgb")
        .withIccProfile("srgb")
        .png({ compressionLevel: 9, effort: 10 })
        .toFile(path.join(outDir, img.output));
      const blur = await sharp(input).resize(12).png().toBuffer();
      manifest[key] = {
        src: `/images/${img.output}`,
        width: img.width,
        height,
        blurDataURL: `data:image/png;base64,${blur.toString("base64")}`,
      };
      report.push({ arquivo: img.output, origem: `${meta.width}×${meta.height}`, final: `${img.width}×${height}`, ampliacao: img.width > meta.width ? "sim" : "não" });
      continue;
    }

    // Escala necessária para cobrir o quadro final (recorte "cover", sem distorção).
    const scale = Math.max(img.width / meta.width, img.height / meta.height);

    const pipeline = sharp(input)
      .rotate()
      .resize(img.width, img.height, {
        fit: "cover",
        position: img.position ?? "centre",
        kernel: sharp.kernel.lanczos3,
      });

    // Ao ampliar, um sharpen leve compensa a suavização do Lanczos.
    if (scale > 1) pipeline.sharpen({ sigma: 0.6, m1: 0.5, m2: 1.5 });

    await pipeline
      .toColorspace("srgb")
      .withIccProfile("srgb")
      .jpeg({ quality: 90, mozjpeg: true, progressive: true, chromaSubsampling: "4:4:4" })
      .toFile(path.join(outDir, img.output));

    const blur = await sharp(input)
      .resize(16, Math.round((16 * img.height) / img.width), { fit: "cover", position: img.position ?? "centre" })
      .toColorspace("srgb")
      .jpeg({ quality: 50 })
      .toBuffer();

    manifest[key] = {
      src: `/images/${img.output}`,
      width: img.width,
      height: img.height,
      blurDataURL: `data:image/jpeg;base64,${blur.toString("base64")}`,
    };
    report.push({
      arquivo: img.output,
      origem: `${meta.width}×${meta.height}`,
      final: `${img.width}×${img.height}`,
      ampliacao: scale > 1 ? `${scale.toFixed(2)}×` : "não",
    });
  }

  if (missing.length) {
    console.warn("Fotos ainda não encontradas (mantidas as versões atuais):");
    missing.forEach((m) => console.warn("  -", m));
  }

  const ts = `// Gerado por scripts/optimize-images.mjs — não edite manualmente.
export const IMAGE_DATA = ${JSON.stringify(manifest, null, 2)} as const;

export type ImageKey = keyof typeof IMAGE_DATA;
`;
  await writeFile(manifestPath, ts);
  console.table(report);
  console.log(`\n${report.length}/${IMAGES.length} imagens processadas em public/images.`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
