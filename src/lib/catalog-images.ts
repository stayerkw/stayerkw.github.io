// صور الكتالوج: الجديدة من src/assets/catalog، والمنشورة سابقاً من مجلدات المحتوى (بلا نسخ مكرر).
// يرجع: خريطة المفتاح → الصورة، ورابط نسخة كبيرة للتكبير، وقائمة صور للبيانات المنظمة.
import type { ImageMetadata } from "astro";
import { getImage } from "astro:assets";
import { catalog } from "../data/catalog";

const files = import.meta.glob<{ default: ImageMetadata }>(
  ["/src/assets/catalog/*.webp", "/src/content/projects/images/*.{jpg,jpeg,webp,png}", "/src/content/products/images/*.{jpg,jpeg,webp,png}"],
  { eager: true }
);

const pathOf = (key: string) => {
  const [dir, name] = key.split("/");
  return dir === "catalog" ? `/src/assets/catalog/${name}` : `/src/content/${dir}/images/${name}`;
};

export async function loadCatalogImages(lang: "ar" | "en") {
  const images: Record<string, ImageMetadata> = {};
  const fullSrc: Record<string, string> = {};
  const gallery: { url: string; caption: string }[] = [];
  for (const s of catalog)
    for (const g of s.groups)
      for (const it of g.items) {
        const mod = files[pathOf(it.img)];
        if (!mod) throw new Error(`[catalog] صورة غير موجودة: ${it.img}`);
        images[it.img] = mod.default;
        const big = await getImage({ src: mod.default, width: Math.min(1400, mod.default.width), format: "webp", quality: 70 });
        fullSrc[it.img] = big.src;
        gallery.push({ url: big.src, caption: `${it.code} — ${it[lang].t}` });
      }
  return { images, fullSrc, gallery };
}
