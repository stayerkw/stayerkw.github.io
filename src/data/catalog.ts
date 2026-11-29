// كتالوج الستائر — شهر 10/2026 (طلب المالك 29 نوفمبر 2026): نسخة عربية /catalog/ وإنجليزية /en/catalog/ من البيانات نفسها.
// الصور: الجديدة في src/assets/catalog/ (قُصّت منها بطاقات المحلات الأخرى وملصقات الأسعار)، والمنشورة سابقاً تُعاد من مجلدات المحتوى بلا نسخ.
// img: «catalog/x.webp» أو «projects/x.jpg» أو «products/x.webp».
// الألوان (colors) عائلات للفلتر: beige, white, grey, blue, brown, green, pink, multi.
// السعر من مصدر واحد: priceId من pricing.json، أو productPrice من منتج منشور (المعدني والشريطي غير موجودين في pricing.json).

export type ColorKey = "beige" | "white" | "grey" | "blue" | "brown" | "green" | "pink" | "multi";

export const colorNames: Record<ColorKey, { ar: string; en: string; swatch: string }> = {
  beige: { ar: "بيج وكريمي", en: "Beige & cream", swatch: "#d8c7a8" },
  white: { ar: "أبيض", en: "White", swatch: "#f7f5f0" },
  grey: { ar: "رمادي", en: "Grey", swatch: "#8d8a86" },
  blue: { ar: "أزرق وكحلي", en: "Blue & navy", swatch: "#3f5a7a" },
  brown: { ar: "بني", en: "Brown", swatch: "#6e4f36" },
  green: { ar: "أخضر", en: "Green", swatch: "#6f7d62" },
  pink: { ar: "وردي", en: "Pink", swatch: "#e3b9b9" },
  multi: { ar: "ألوان متعددة", en: "Many colours", swatch: "conic-gradient(#c9a27a,#8d8a86,#3f5a7a,#6f7d62,#e3b9b9,#c9a27a)" },
};

export interface CatalogItem {
  code: string;
  img: string;
  colors: ColorKey[];
  ar: { t: string; d: string; alt: string };
  en: { t: string; d: string; alt: string };
  /** صفحة مرتبطة (منتج/عمل منشور) — وإلا رابط القسم */
  href?: { ar: string; en?: string };
}

export interface CatalogGroup {
  ar: string;
  en: string;
  /** شارة عدد الطبقات */
  layers?: { ar: string; en: string };
  items: CatalogItem[];
}

export interface CatalogSection {
  id: string;
  ar: { title: string; intro: string };
  en: { title: string; intro: string };
  typeHref: { ar: string; en: string };
  /** الأسعار: معرّفات pricing.json أو نوع منتج يُقرأ سعره من المنتج المنشور */
  prices?: { priceId?: string; productType?: string; label: { ar: string; en: string } }[];
  groups: CatalogGroup[];
}

const L1 = { ar: "طبقة واحدة (خط واحد)", en: "Single layer" };
const L2 = { ar: "طبقتان (خطين) مع شيفون", en: "Two layers with sheer" };

export const catalogMonth = { ar: "10/2026", en: "10/2026" };

export const catalog: CatalogSection[] = [
  {
    id: "wave",
    ar: {
      title: "ستائر ويفي",
      intro: "ستارة بموجات منتظمة على سكة سقف أو جدار، وتُسعَّر بالمتر الطولي (العرض فقط). تُفصَّل بخط واحد من الشيفون أو القماش، أو بخطين: قماش من الخارج وشيفون من الداخل.",
    },
    en: {
      title: "Wave curtains",
      intro: "Even, regular folds on a ceiling or wall track, priced per linear metre (width only). Made as a single layer of sheer or fabric, or as two layers: fabric in front with a sheer behind.",
    },
    typeHref: { ar: "/curtains/wave/", en: "/en/wave-curtains/" },
    prices: [
      { priceId: "wave", label: { ar: "خط واحد", en: "Single layer" } },
      { priceId: "wave-sheer", label: { ar: "خطين مع شيفون", en: "Two layers with sheer" } },
    ],
    groups: [
      {
        ar: "ويفي بخط واحد",
        en: "Single-layer wave",
        layers: L1,
        items: [
          {
            code: "W-01", img: "catalog/wave-shifon-bieji-ghurfat-nawm.webp", colors: ["beige"],
            ar: { t: "ويفي شيفون بيج لغرفة نوم", d: "شيفون بيج على كامل الجدار، يمرر ضوء النهار ويحجب الرؤية من الخارج.", alt: "ستارة ويفي شيفون بيج على جدار غرفة نوم كامل يمر منها ضوء النافذة" },
            en: { t: "Beige sheer wave, bedroom", d: "Beige sheer across the whole wall; lets daylight in and blocks the view from outside.", alt: "Beige sheer wave curtain across a full bedroom wall with daylight coming through" },
          },
          {
            code: "W-02", img: "catalog/wave-shifon-kremi-idaa.webp", colors: ["beige", "white"],
            ar: { t: "ويفي شيفون كريمي مع إضاءة مخفية", d: "شيفون كريمي من السقف إلى الأرض تحت إضاءة مخفية في الجبس.", alt: "ستارة ويفي شيفون كريمي من السقف إلى الأرض تحت إضاءة مخفية دافئة" },
            en: { t: "Cream sheer wave with cove lighting", d: "Cream sheer from ceiling to floor under a hidden lighting cove.", alt: "Cream sheer wave curtain from ceiling to floor under warm hidden cove lighting" },
          },
          {
            code: "W-03", img: "products/wave-linen-shafaf-abyad-zawiya-3.webp", colors: ["white"],
            ar: { t: "ويفي لينن شفاف أبيض لزاوية صالة", d: "لينن أبيض شفاف يلتف على زاوية الصالة.", alt: "ستارة ويفي لينن شفاف أبيض على زاوية صالة بإضاءة مخفية" },
            en: { t: "White linen-look sheer wave, corner", d: "Translucent white linen-look fabric wrapping a living-room corner.", alt: "White translucent linen-look wave curtain around a living room corner" },
            href: { ar: "/products/wave-linen-shafaf-abyad-zawiya/" },
          },
          {
            code: "W-04", img: "products/wave-linen-shafaf-dining-room-2.webp", colors: ["white"],
            ar: { t: "ويفي لينن شفاف أوف وايت لغرفة طعام", d: "خط واحد أوف وايت خلف طاولة طعام بواجهة زجاجية.", alt: "ستارة ويفي لينن شفاف أوف وايت خلف طاولة طعام رخامية" },
            en: { t: "Off-white sheer wave, dining room", d: "A single off-white layer behind a dining table along a glass wall.", alt: "Off-white sheer wave curtain behind a marble dining table" },
            href: { ar: "/products/wave-linen-shafaf-dining-room/" },
          },
          {
            code: "W-05", img: "products/wave-shifon-wardi-2.webp", colors: ["pink"],
            ar: { t: "ويفي شيفون وردي", d: "شيفون وردي شفاف بخط واحد.", alt: "ستارة ويفي شيفون وردي شفاف على جدار أبيض" },
            en: { t: "Pink sheer wave", d: "Translucent pink sheer in a single layer.", alt: "Pink sheer wave curtain on a white wall" },
            href: { ar: "/products/wave-shifon-wardi/" },
          },
          {
            code: "W-06", img: "catalog/wave-bieji-zawiya-idaa.webp", colors: ["beige"],
            ar: { t: "ويفي قماش بيج لزاوية صالة", d: "قماش بيج يغطي جدارين متصلين تحت إضاءة مخفية.", alt: "ستارة ويفي قماش بيج تغطي زاوية صالة بجدارين تحت إضاءة مخفية" },
            en: { t: "Beige fabric wave, living-room corner", d: "Beige fabric covering two joined walls under a lighting cove.", alt: "Beige fabric wave curtain covering a living room corner under cove lighting" },
          },
          {
            code: "W-07", img: "projects/wave-beige-full-wall.jpg", colors: ["beige"],
            ar: { t: "ويفي بيج على جدار كامل", d: "قماش بيج من جدار إلى جدار على سكة سقف.", alt: "ستارة ويفي بيج على جدار كامل على سكة سقف" },
            en: { t: "Beige wave, full wall", d: "Beige fabric wall to wall on a ceiling track.", alt: "Beige wave curtain across a full wall on a ceiling track" },
            href: { ar: "/projects/wave-beige-full-wall/" },
          },
          {
            code: "W-08", img: "catalog/wave-bieji-katan-qarib.webp", colors: ["beige"],
            ar: { t: "ويفي بيج بملمس كتان", d: "صورة قريبة لقماش بيج بملمس كتان خلف كنب الصالة.", alt: "صورة قريبة لستارة ويفي بيج بملمس كتان خلف كنب صالة" },
            en: { t: "Beige linen-look wave, close-up", d: "Close-up of beige linen-texture fabric behind a sofa.", alt: "Close-up of a beige linen-texture wave curtain behind a sofa" },
          },
        ],
      },
      {
        ar: "ويفي بخطين: قماش مع شيفون",
        en: "Two-layer wave: fabric with sheer",
        layers: L2,
        items: [
          {
            code: "W-09", img: "catalog/wave-bieji-shifon-sala.webp", colors: ["beige", "white"],
            ar: { t: "ويفي بيج مع شيفون لصالة", d: "قماش بيج وشيفون أبيض على ثلاث نوافذ في جدار واحد.", alt: "ستائر ويفي بيج مع شيفون أبيض على جدار صالة بثلاث نوافذ" },
            en: { t: "Beige wave with sheer, living room", d: "Beige fabric and white sheer across three windows on one wall.", alt: "Beige wave curtains with white sheer across a living room wall with three windows" },
          },
          {
            code: "W-10", img: "projects/wave-beige-sheer-living.jpg", colors: ["beige", "white"],
            ar: { t: "ويفي بيج مع شيفون في المنتصف", d: "قماش بيج على الجانبين وشيفون أبيض في الوسط.", alt: "ستائر ويفي بيج على الجانبين وشيفون أبيض في الوسط" },
            en: { t: "Beige wave, sheer in the middle", d: "Beige fabric on both sides and white sheer in the middle.", alt: "Beige wave curtains on both sides with white sheer in the middle" },
            href: { ar: "/projects/wave-beige-sheer-living/" },
          },
          {
            code: "W-11", img: "products/wave-bieji-idaa-makhfiya-abu-fatira-1.webp", colors: ["beige"],
            ar: { t: "ويفي بيج خطين مع إضاءة مخفية", d: "خطان بيج على سكة مخفية في السقف مع إضاءة.", alt: "ستائر ويفي بيج بخطين على جدار كامل تحت إضاءة مخفية" },
            en: { t: "Two-layer beige wave with cove lighting", d: "Two beige layers on a recessed ceiling track with hidden lighting.", alt: "Two-layer beige wave curtains on a full wall under hidden lighting" },
            href: { ar: "/products/wave-bieji-idaa-makhfiya-abu-fatira/" },
          },
          {
            code: "W-12", img: "projects/wave-sheer-chandelier-living.jpg", colors: ["beige", "white"],
            ar: { t: "ويفي بيج فاتح مع شيفون لصالة بثريا", d: "قماش بيج فاتح وشيفون أبيض أمام نافذة بشبك.", alt: "ستائر ويفي بيج فاتح مع شيفون أبيض في صالة بثريا وأرضية رخام" },
            en: { t: "Light beige wave with sheer, chandelier room", d: "Light beige fabric with white sheer in front of a barred window.", alt: "Light beige wave curtains with white sheer in a marble-floored room with a chandelier" },
            href: { ar: "/projects/wave-sheer-chandelier-living/" },
          },
          {
            code: "W-13", img: "projects/wave-sheer-cornice-living.jpg", colors: ["grey", "white"],
            ar: { t: "ويفي رمادي مع شيفون وصندوق علوي", d: "قماش رمادي وشيفون أبيض تحت صندوق يخفي السكة.", alt: "ستائر ويفي رمادي مع شيفون أبيض تحت صندوق علوي يخفي السكة" },
            en: { t: "Grey wave with sheer and pelmet box", d: "Grey fabric and white sheer under a box that hides the track.", alt: "Grey wave curtains with white sheer under a pelmet box hiding the track" },
            href: { ar: "/projects/wave-sheer-cornice-living/" },
          },
          {
            code: "W-14", img: "projects/wave-grey-sheer-bedroom.jpg", colors: ["grey", "white"],
            ar: { t: "ويفي رمادي مع شيفون لغرفة نوم", d: "قماش رمادي وشيفون أبيض تحت إضاءة مخفية.", alt: "ستائر ويفي رمادي مع شيفون أبيض في غرفة نوم تحت إضاءة مخفية" },
            en: { t: "Grey wave with sheer, bedroom", d: "Grey fabric and white sheer under hidden lighting.", alt: "Grey wave curtains with white sheer in a bedroom under hidden lighting" },
            href: { ar: "/projects/wave-grey-sheer-bedroom/" },
          },
        ],
      },
    ],
  },
  {
    id: "classic",
    ar: {
      title: "ستائر قماش بكسرات وربطات",
      intro: "ستائر قماش بكسرات تُجمع بربطة أو حزام أو شراشيب، وغالباً بخطين: قماش من الخارج وشيفون من الداخل. السعر حسب القماش والمقاس.",
    },
    en: {
      title: "Pleated curtains with tie-backs",
      intro: "Pleated fabric curtains gathered with a tie-back, strap or tassel, usually in two layers: fabric in front and a sheer behind. Price depends on the fabric and size.",
    },
    typeHref: { ar: "/services/tailoring/", en: "/en/custom-curtains/" },
    groups: [
      {
        ar: "قماش مع شيفون",
        en: "Fabric with sheer",
        layers: L2,
        items: [
          {
            code: "C-01", img: "catalog/klasik-bieji-shifon-hashiya.webp", colors: ["beige", "grey", "white"],
            ar: { t: "ستائر بيج بحاشية رمادية مع شيفون", d: "قماش بيج بشريط جانبي رمادي، وشيفون أبيض في المنتصف.", alt: "ستائر قماش بيج بحاشية جانبية رمادية مع شيفون أبيض خلف كنب رمادي" },
            en: { t: "Beige curtains with grey border and sheer", d: "Beige fabric with a grey side band, white sheer in the middle.", alt: "Beige pleated curtains with a grey side border and white sheer behind a grey sofa" },
          },
          {
            code: "C-02", img: "catalog/klasik-bieji-shrashib-mamarr.webp", colors: ["beige", "white"],
            ar: { t: "ستارة بيج بربطة وشرابة مع شيفون", d: "قماش بيج مرفوع بربطة جانبية وشرابة، وشيفون أبيض خلفه.", alt: "ستارة قماش بيج مرفوعة بربطة وشرابة ذهبية مع شيفون أبيض في ممر" },
            en: { t: "Beige curtain with tassel tie-back and sheer", d: "Beige fabric swept to the side with a cord and tassel, white sheer behind.", alt: "Beige curtain swept back with a cord and gold tassel over a white sheer in a hallway" },
          },
          {
            code: "C-03", img: "catalog/klasik-mukhmal-bieji-masaka-dhahabiya.webp", colors: ["beige", "white"],
            ar: { t: "ستائر مخمل بيج بمسكات ذهبية مع شيفون", d: "مخمل بيج على زاوية نافذة، يُجمع بمسكات ذهبية.", alt: "ستائر مخمل بيج بمسكات ذهبية على شكل ورقة مع شيفون أبيض على نافذة زاوية" },
            en: { t: "Beige velvet curtains with gold holdbacks", d: "Beige velvet around a corner window, held by gold holdbacks.", alt: "Beige velvet curtains with gold leaf holdbacks and white sheer around a corner window" },
          },
        ],
      },
      {
        ar: "قماش بخط واحد",
        en: "Fabric only",
        layers: L1,
        items: [
          {
            code: "C-04", img: "catalog/klasik-ramadi-hizam.webp", colors: ["grey"],
            ar: { t: "ستارة رمادي بحزام من القماش نفسه", d: "صورة قريبة لكسرات منتظمة يجمعها حزام بخطاف معدني.", alt: "صورة قريبة لستارة قماش رمادي بكسرات مجموعة بحزام من القماش نفسه" },
            en: { t: "Grey curtain with matching strap", d: "Close-up of even pleats gathered by a fabric strap on a metal hook.", alt: "Close-up of a grey pleated curtain gathered with a strap of the same fabric" },
          },
        ],
      },
    ],
  },
  {
    id: "fabrics",
    ar: {
      title: "أقمشة الستائر وألوانها",
      intro: "عينات من الأقمشة المتوفرة لدينا للتفصيل، مرتبة حسب النوع. نُحضر العينات معنا في زيارة القياس لتختار اللون على نافذتك.",
    },
    en: {
      title: "Curtain fabrics and colours",
      intro: "Samples of the fabrics we tailor with, grouped by type. We bring the samples to the measuring visit so you can choose the colour at your own window.",
    },
    typeHref: { ar: "/services/tailoring/", en: "/en/custom-curtains/" },
    groups: [
      {
        ar: "شيفون (شفاف)",
        en: "Sheer",
        items: [
          {
            code: "F-01", img: "catalog/shifon-katan-bieji-340.webp", colors: ["beige"],
            ar: { t: "شيفون بيج بملمس كتان، عرض 340 سم", d: "100% بوليستر، وعرضه 340 سم يكفي ارتفاع أغلب الجدران بلا وصلات.", alt: "قماش شيفون بيج شفاف بملمس كتان" },
            en: { t: "Beige linen-look sheer, 340 cm wide", d: "100% polyester; the 340 cm width covers most wall heights without seams.", alt: "Beige translucent linen-look sheer fabric" },
            href: { ar: "/curtains/sheer/", en: "/en/sheer-curtains/" },
          },
          {
            code: "F-02", img: "catalog/shifon-abyad-katan.webp", colors: ["white"],
            ar: { t: "شيفون أبيض بملمس كتان", d: "أبيض ناعم يخفف الضوء ويحفظ الخصوصية نهاراً.", alt: "قماش شيفون أبيض بملمس كتان" },
            en: { t: "White linen-look sheer", d: "Soft white that diffuses light and keeps daytime privacy.", alt: "White linen-look sheer fabric" },
            href: { ar: "/curtains/sheer/", en: "/en/sheer-curtains/" },
          },
          {
            code: "F-03", img: "catalog/shifon-ramadi-fateh.webp", colors: ["grey"],
            ar: { t: "شيفون رمادي فاتح", d: "رمادي فاتح شفاف بنسيج كتان.", alt: "قماش شيفون رمادي فاتح شفاف" },
            en: { t: "Light grey sheer", d: "Translucent light grey with a linen weave.", alt: "Light grey translucent sheer fabric" },
            href: { ar: "/curtains/sheer/", en: "/en/sheer-curtains/" },
          },
          {
            code: "F-04", img: "catalog/shifon-khutut-murabbaat.webp", colors: ["white"],
            ar: { t: "شيفون أبيض بخطوط مربعات", d: "شيفون أبيض بخطوط رفيعة متقاطعة.", alt: "قماش شيفون أبيض بخطوط رفيعة متقاطعة على شكل مربعات" },
            en: { t: "White sheer with fine check lines", d: "White sheer with thin crossing lines.", alt: "White sheer fabric with fine crossing check lines" },
            href: { ar: "/curtains/sheer/", en: "/en/sheer-curtains/" },
          },
        ],
      },
      {
        ar: "بلاك اوت (معتم)",
        en: "Blackout",
        items: [
          {
            code: "F-05", img: "catalog/blackout-3-tabaqat-bieji.webp", colors: ["beige"],
            ar: { t: "بلاك اوت بيج 3 طبقات بملمس كتان", d: "قماش بثلاث طبقات يحجب الضوء بالكامل، 100% بوليستر.", alt: "قماش بلاك اوت بيج بثلاث طبقات بملمس كتان" },
            en: { t: "Beige 3-pass blackout, linen texture", d: "Three-layer fabric that blocks light fully; 100% polyester.", alt: "Beige three-pass blackout fabric with a linen texture" },
            href: { ar: "/curtains/blackout/", en: "/en/blackout-curtains/" },
          },
        ],
      },
      {
        ar: "كتان",
        en: "Linen-look fabrics",
        items: [
          {
            code: "F-06", img: "catalog/katan-bieji.webp", colors: ["beige"],
            ar: { t: "كتان بيج", d: "بيج طبيعي بنسيج واضح.", alt: "عينة قماش كتان بيج" },
            en: { t: "Beige linen-look", d: "Natural beige with a visible weave.", alt: "Beige linen-look fabric sample" },
          },
          {
            code: "F-07", img: "catalog/katan-ramadi-azraq.webp", colors: ["grey", "blue"],
            ar: { t: "كتان رمادي وأزرق", d: "لونان من النسيج نفسه: رمادي زيتي وأزرق.", alt: "عينتا قماش كتان رمادي وأزرق" },
            en: { t: "Grey and blue linen-look", d: "Two colours of the same weave: olive grey and blue.", alt: "Grey and blue linen-look fabric samples" },
          },
          {
            code: "F-08", img: "catalog/katan-alwan-hadia.webp", colors: ["grey", "beige", "blue", "green", "pink"],
            ar: { t: "كتان بألوان هادئة", d: "رمادي وبيج ووردي فاتح وأزرق فاتح وزيتي.", alt: "عينات قماش كتان بألوان رمادي وبيج ووردي فاتح وأزرق فاتح وزيتي" },
            en: { t: "Linen-look in soft colours", d: "Grey, beige, light pink, light blue and olive.", alt: "Linen-look fabric samples in grey, beige, light pink, light blue and olive" },
          },
          {
            code: "F-09", img: "catalog/katan-alwan-mutaddida.webp", colors: ["multi"],
            ar: { t: "كتان بألوان متعددة", d: "من البيج والرمادي إلى البرتقالي والأحمر والكحلي والوردي.", alt: "عينات قماش كتان بألوان بيج ورمادي وبرتقالي وأحمر وكحلي ووردي" },
            en: { t: "Linen-look in many colours", d: "From beige and grey to orange, red, navy and pink.", alt: "Linen-look fabric samples in beige, grey, orange, red, navy and pink" },
          },
          {
            code: "F-10", img: "catalog/katan-nasij-shafaf.webp", colors: ["grey", "white"],
            ar: { t: "كتان بنسيج مفتوح، رمادي فاتح وكريمي", d: "نسيج مفتوح يمرر قليلاً من الضوء.", alt: "قماش كتان بنسيج مفتوح بلونين رمادي فاتح وكريمي" },
            en: { t: "Open-weave linen-look, light grey and cream", d: "An open weave that lets a little light through.", alt: "Open-weave linen-look fabric in light grey and cream" },
          },
        ],
      },
      {
        ar: "مخمل",
        en: "Velvet",
        items: [
          {
            code: "F-11", img: "catalog/mukhmal-alwan-21.webp", colors: ["multi"],
            ar: { t: "مخمل بأكثر من 20 لوناً", d: "من الكريمي والبيج والبني إلى الرمادي والأزرق والأخضر.", alt: "عينات قماش مخمل بأكثر من عشرين لوناً من الكريمي إلى الأخضر" },
            en: { t: "Velvet in over 20 colours", d: "From cream, beige and brown to grey, blue and green.", alt: "Velvet fabric samples in more than twenty colours from cream to green" },
          },
          {
            code: "F-12", img: "catalog/mukhmal-alwan-fatiha.webp", colors: ["beige", "white", "pink", "grey", "green"],
            ar: { t: "مخمل بدرجات فاتحة", d: "أبيض ووردي فاتح وبيج ورمادي فاتح وأخضر فاتح.", alt: "عينات قماش مخمل بدرجات فاتحة: أبيض ووردي وبيج ورمادي وأخضر" },
            en: { t: "Velvet in light shades", d: "White, light pink, beige, light grey and light green.", alt: "Velvet samples in light shades of white, pink, beige, grey and green" },
          },
          {
            code: "F-13", img: "catalog/mukhmal-katan-bieji-bunni.webp", colors: ["beige", "brown"],
            ar: { t: "مخمل بيج وبني مع كتان", d: "درجات البيج حتى البني مع كتان أبيض للخط الثاني.", alt: "عينات مخمل بدرجات البيج والبني مع قماش كتان أبيض" },
            en: { t: "Beige to brown velvet with linen", d: "Beige through brown, with white linen-look for the second layer.", alt: "Velvet samples from beige to brown with a white linen-look fabric" },
          },
          {
            code: "F-14", img: "catalog/mukhmal-katan-ramadi-kuhli.webp", colors: ["grey", "blue"],
            ar: { t: "مخمل رمادي وكحلي مع كتان", d: "رمادي فاتح وغامق وكحلي مع كتان كريمي.", alt: "عينات مخمل رمادي فاتح وغامق وكحلي مع قماش كتان كريمي" },
            en: { t: "Grey and navy velvet with linen", d: "Light grey, dark grey and navy, with cream linen-look.", alt: "Light grey, dark grey and navy velvet samples with a cream linen-look fabric" },
          },
        ],
      },
      {
        ar: "نقشة متعرجة (هيرنج بون)",
        en: "Herringbone",
        items: [
          {
            code: "F-15", img: "catalog/herringbone-8-alwan.webp", colors: ["grey", "beige", "brown"],
            ar: { t: "هيرنج بون بثمانية ألوان", d: "درجات الرمادي والبيج والبني بنقشة متعرجة دقيقة.", alt: "ثمانية ألوان من قماش بنقشة متعرجة بدرجات الرمادي والبيج والبني" },
            en: { t: "Herringbone in eight colours", d: "Greys, beiges and browns in a fine zig-zag weave.", alt: "Eight herringbone fabrics in shades of grey, beige and brown" },
          },
          {
            code: "F-16", img: "catalog/herringbone-3-alwan.webp", colors: ["grey", "brown"],
            ar: { t: "هيرنج بون رمادي وبني", d: "صورة قريبة للنقشة بثلاثة ألوان.", alt: "صورة قريبة لقماش بنقشة متعرجة بثلاثة ألوان رمادي وبني" },
            en: { t: "Herringbone in grey and brown", d: "Close-up of the weave in three colours.", alt: "Close-up of herringbone fabric in three grey and brown colours" },
          },
        ],
      },
    ],
  },
  {
    id: "roll",
    ar: {
      title: "ستائر رول",
      intro: "قماش واحد يلتف على أنبوب علوي ويُرفع بسلسلة جانبية. يأتي شفافاً أو بلاك اوت، ويُسعَّر بالمتر المربع.",
    },
    en: {
      title: "Roller blinds",
      intro: "A single fabric that rolls onto a top tube and is raised with a side chain. Available translucent or blackout, priced per square metre.",
    },
    typeHref: { ar: "/curtains/roll/", en: "/en/roller-blinds/" },
    prices: [{ priceId: "roll", label: { ar: "رول", en: "Roller" } }],
    groups: [
      {
        ar: "رول مركّب",
        en: "Installed roller blinds",
        items: [
          {
            code: "R-01", img: "catalog/roll-bieji-nafidha.webp", colors: ["beige"],
            ar: { t: "رول بيج داخل فتحة النافذة", d: "رول بيج بعرض النافذة مركّب داخل الفتحة.", alt: "ستارة رول بيج مركّبة داخل فتحة نافذة عريضة" },
            en: { t: "Beige roller inside the window recess", d: "A beige roller the full width of the window, fitted inside the recess.", alt: "Beige roller blind fitted inside a wide window recess" },
          },
          {
            code: "R-02", img: "projects/mubarak-roll-bathroom.jpg", colors: ["grey"],
            ar: { t: "رول رمادي منقوش لحمّام", d: "قماش رمادي بنقشة خفيفة مع صندوق علوي.", alt: "ستارة رول رمادي منقوش على نافذة حمّام" },
            en: { t: "Patterned grey roller, bathroom", d: "Grey fabric with a light pattern and a top cassette.", alt: "Patterned grey roller blind on a bathroom window" },
            href: { ar: "/projects/mubarak-roll-bathroom/" },
          },
          {
            code: "R-03", img: "projects/mubarak-roll-glass-facade.jpg", colors: ["grey"],
            ar: { t: "رول رمادي لواجهة زجاجية", d: "عدة ستائر رول رمادي متجاورة على واجهة زجاج.", alt: "ستائر رول رمادي متجاورة على واجهة زجاجية بإطلالة بحرية" },
            en: { t: "Grey rollers for a glass facade", d: "Several grey rollers side by side along a glass facade.", alt: "Grey roller blinds side by side along a glass facade with a sea view" },
            href: { ar: "/projects/mubarak-roll-glass-facade/" },
          },
        ],
      },
      {
        ar: "عينات ألوان الرول",
        en: "Roller colour samples",
        items: [
          {
            code: "R-04", img: "catalog/roll-ayyinat-ramadi.webp", colors: ["grey", "white"],
            ar: { t: "رول رمادي فاتح وغامق وأبيض ومنقوش", d: "أربع عينات: رمادي فاتح، رمادي غامق، أبيض، ورمادي بنقشة سداسية.", alt: "عينات ستائر رول رمادي فاتح ورمادي غامق وأبيض ورمادي بنقشة سداسية" },
            en: { t: "Light grey, dark grey, white and patterned", d: "Four samples: light grey, dark grey, white and a hexagon pattern.", alt: "Roller blind samples in light grey, dark grey, white and a hexagon pattern" },
          },
          {
            code: "R-05", img: "catalog/roll-ayyinat-azraq-kremi.webp", colors: ["blue", "beige", "grey"],
            ar: { t: "رول أزرق فاتح وكريمي ورمادي", d: "ثلاث عينات بملمس قماش.", alt: "عينات ستائر رول أزرق فاتح وكريمي ورمادي" },
            en: { t: "Light blue, cream and grey", d: "Three samples with a fabric texture.", alt: "Roller blind samples in light blue, cream and grey" },
          },
          {
            code: "R-06", img: "catalog/roll-ayyinat-akhdar-bieji.webp", colors: ["green", "beige", "grey"],
            ar: { t: "رول رمادي فاتح وأخضر وبيج", d: "ثلاث عينات، منها أخضر بنسيج بارز.", alt: "عينات ستائر رول رمادي فاتح وأخضر بنسيج بارز وبيج" },
            en: { t: "Light grey, green and beige", d: "Three samples, including a textured green.", alt: "Roller blind samples in light grey, textured green and beige" },
          },
        ],
      },
    ],
  },
  {
    id: "zebra",
    ar: {
      title: "ستائر زيبرا (ليلي نهاري)",
      intro: "رول بطبقتين من شرائط شفافة ومعتمة متبادلة، تتحكم بالضوء والخصوصية دون رفع الستارة. تُسعَّر بالمتر المربع.",
    },
    en: {
      title: "Zebra blinds (day and night)",
      intro: "A roller with two layers of alternating sheer and solid stripes, controlling light and privacy without lifting the blind. Priced per square metre.",
    },
    typeHref: { ar: "/curtains/zebra/", en: "/en/zebra-blinds/" },
    prices: [{ priceId: "zebra", label: { ar: "زيبرا", en: "Zebra" } }],
    groups: [
      {
        ar: "ألوان ونماذج الزيبرا",
        en: "Zebra colours and examples",
        items: [
          {
            code: "Z-01", img: "products/zebra-katalog-alwan-2.webp", colors: ["multi"],
            ar: { t: "زيبرا بثمانية ألوان", d: "فضي ورمادي فاتح وغامق وفحمي وكريمي وبيج وكراميل وعنابي.", alt: "ثمانية ألوان من ستائر زيبرا معروضة في صفين" },
            en: { t: "Zebra in eight colours", d: "Silver, light and dark grey, charcoal, cream, beige, caramel and burgundy.", alt: "Eight zebra blind colours displayed in two rows" },
            href: { ar: "/products/zebra-katalog-alwan/" },
          },
          {
            code: "Z-02", img: "products/zebra-bunni-ghamiq-ghurfat-nawm-1.jpg", colors: ["brown"],
            ar: { t: "زيبرا بني غامق لغرفة نوم", d: "شرائط بنية بملمس يشبه الخشب مع صندوق علوي.", alt: "ستارة زيبرا بني غامق على نافذة غرفة نوم" },
            en: { t: "Dark brown zebra, bedroom", d: "Brown wood-texture stripes with a top cassette.", alt: "Dark brown zebra blind on a bedroom window" },
            href: { ar: "/products/zebra-bunni-ghamiq-ghurfat-nawm/" },
          },
          {
            code: "Z-03", img: "projects/capital-zebra-black-bedroom-1.jpg", colors: ["grey"],
            ar: { t: "زيبرا أسود لغرفة نوم", d: "شرائح مفتوحة يدخل منها ضوء النهار.", alt: "ستارة زيبرا سوداء بشرائح مفتوحة على نافذة غرفة نوم" },
            en: { t: "Black zebra, bedroom", d: "Stripes open to let daylight in.", alt: "Black zebra blind with open stripes on a bedroom window" },
            href: { ar: "/projects/capital-zebra-black-bedroom/", en: "/en/projects/capital-zebra-black-bedroom/" },
          },
          {
            code: "Z-04", img: "projects/capital-zebra-grey-clinic-1.jpg", colors: ["grey"],
            ar: { t: "زيبرا رمادي لعيادة", d: "ستارتان متجاورتان بشرائح مغلقة للخصوصية.", alt: "ستارتا زيبرا رماديتان بشرائح مغلقة في عيادة" },
            en: { t: "Grey zebra, clinic", d: "Two blinds side by side, stripes closed for privacy.", alt: "Two grey zebra blinds with closed stripes in a clinic" },
            href: { ar: "/projects/capital-zebra-grey-clinic/", en: "/en/projects/capital-zebra-grey-clinic/" },
          },
        ],
      },
    ],
  },
  {
    id: "vertical",
    ar: {
      title: "ستائر شريطية (عمودية)",
      intro: "شرائح قماش طولية تدور لضبط الضوء وتنسحب إلى جانب واحد، مناسبة للمكاتب والواجهات الزجاجية. تُسعَّر بالمتر المربع.",
    },
    en: {
      title: "Vertical blinds",
      intro: "Vertical fabric slats that turn to control light and draw to one side; well suited to offices and glass walls. Priced per square metre.",
    },
    typeHref: { ar: "/curtains/vertical/", en: "/en/office-blinds/" },
    prices: [{ productType: "vertical", label: { ar: "شريطي", en: "Vertical" } }],
    groups: [
      {
        ar: "ألوان ونماذج الشريطي",
        en: "Vertical blind colours and examples",
        items: [
          {
            code: "V-01", img: "products/sataer-amudiya-sharitiya-katalog-4.webp", colors: ["beige"],
            ar: { t: "شريطي بيج لمكتب", d: "شرائح بيج بملمس كتان بجانب مكتب خشبي.", alt: "ستارة شريطية بيج بملمس كتان على نافذة مكتب" },
            en: { t: "Beige vertical blind, office", d: "Beige linen-texture slats next to a wooden desk.", alt: "Beige linen-texture vertical blind on an office window" },
            href: { ar: "/products/sataer-amudiya-sharitiya-katalog/" },
          },
          {
            code: "V-02", img: "projects/sataer-amudiya-makatib-work-8.webp", colors: ["beige"],
            ar: { t: "شريطي بيج بشرائح مغلقة", d: "الستارة نفسها بشرائح مغلقة تماماً.", alt: "ستارة شريطية بيج بشرائح مغلقة على جدار مكتب" },
            en: { t: "Beige vertical blind, slats closed", d: "The same blind with the slats fully closed.", alt: "Beige vertical blind with closed slats on an office wall" },
            href: { ar: "/projects/sataer-amudiya-makatib-work/" },
          },
          {
            code: "V-03", img: "products/sataer-amudiya-sharitiya-katalog-2.webp", colors: ["brown", "beige"],
            ar: { t: "شريطي بني مع كريمي", d: "شرائح بلونين متناوبين.", alt: "ستارة شريطية بشرائح بني وكريمي متناوبة" },
            en: { t: "Brown and cream vertical blind", d: "Slats in two alternating colours.", alt: "Vertical blind with alternating brown and cream slats" },
            href: { ar: "/products/sataer-amudiya-sharitiya-katalog/" },
          },
          {
            code: "V-04", img: "projects/sataer-amudiya-buyut-work-4.webp", colors: ["blue", "grey"],
            ar: { t: "شريطي كحلي رمادي لغرفة", d: "شرائح كحلي مائل للرمادي بسلسلة تحكم جانبية.", alt: "ستارة شريطية كحلي رمادي على نافذة غرفة" },
            en: { t: "Navy-grey vertical blind, room", d: "Grey-navy slats with a side control chain.", alt: "Navy-grey vertical blind on a room window" },
            href: { ar: "/projects/sataer-amudiya-buyut-work/" },
          },
          {
            code: "V-05", img: "projects/sataer-amudiya-makatib-work-2.webp", colors: ["grey"],
            ar: { t: "شريطي رمادي لمكتب بإطلالة", d: "شرائح رمادي مفتوحة على واجهة زجاجية.", alt: "ستارة شريطية رمادي بشرائح مفتوحة على واجهة زجاجية لمكتب" },
            en: { t: "Grey vertical blind, office with a view", d: "Grey slats open across a glass facade.", alt: "Grey vertical blind with open slats across an office glass facade" },
            href: { ar: "/projects/sataer-amudiya-makatib-work/" },
          },
        ],
      },
    ],
  },
  {
    id: "metal",
    ar: {
      title: "ستائر معدنية (ألمنيوم)",
      intro: "شرائح ألمنيوم أفقية تُميَّل لضبط الضوء، لا تتأثر بالرطوبة فتناسب الحمامات والمطابخ والمكاتب. تُسعَّر بالمتر المربع.",
    },
    en: {
      title: "Aluminium blinds",
      intro: "Horizontal aluminium slats that tilt to control light. They are not affected by humidity, so they suit bathrooms, kitchens and offices. Priced per square metre.",
    },
    typeHref: { ar: "/curtains/metal/", en: "/en/office-blinds/" },
    prices: [{ productType: "metal", label: { ar: "معدني", en: "Aluminium" } }],
    groups: [
      {
        ar: "ألوان ونماذج المعدني",
        en: "Aluminium colours and examples",
        items: [
          {
            code: "M-01", img: "catalog/maadani-ayyinat-alwan.webp", colors: ["multi"],
            ar: { t: "ألوان الشرائح المعدنية", d: "أبيض وبيج وذهبي فاتح وبني وفضي وأخضر غامق وبلون الخشب.", alt: "عينات ستائر معدنية بألوان أبيض وبيج وبني وفضي وأخضر غامق وبلون الخشب" },
            en: { t: "Aluminium slat colours", d: "White, beige, light gold, brown, silver, dark green and wood-effect.", alt: "Aluminium blind samples in white, beige, brown, silver, dark green and wood effect" },
          },
          {
            code: "M-02", img: "products/sataer-maadaniya-aluminium-ramadi-ghamiq-1.webp", colors: ["grey"],
            ar: { t: "معدني رمادي غامق لغرفة", d: "شرائح رفيعة رمادي غامق داخل فتحة النافذة.", alt: "ستارة معدنية ألمنيوم رمادي غامق داخل فتحة نافذة" },
            en: { t: "Dark grey aluminium, room", d: "Thin dark grey slats inside the window recess.", alt: "Dark grey aluminium blind inside a window recess" },
            href: { ar: "/products/sataer-maadaniya-aluminium-ramadi-ghamiq/" },
          },
          {
            code: "M-03", img: "products/sataer-maadaniya-aluminium-ramadi-ghamiq-2.webp", colors: ["grey"],
            ar: { t: "معدني رمادي غامق بجانب التلفزيون", d: "النوع نفسه على نافذة أخرى في الغرفة.", alt: "ستارة معدنية رمادي غامق على نافذة بجانب تلفزيون" },
            en: { t: "Dark grey aluminium beside a TV", d: "The same blind on another window in the room.", alt: "Dark grey aluminium blind on a window beside a TV" },
            href: { ar: "/products/sataer-maadaniya-aluminium-ramadi-ghamiq/" },
          },
          {
            code: "M-04", img: "catalog/maadani-ramadi-ghamiq-hammam.webp", colors: ["grey", "blue"],
            ar: { t: "معدني رمادي مزرق بشرائح عريضة لحمّام", d: "شرائح عريضة على نافذة داخل منطقة الدش.", alt: "ستارة معدنية رمادي مزرق بشرائح عريضة على نافذة حمّام" },
            en: { t: "Blue-grey wide-slat aluminium, bathroom", d: "Wide slats on a window inside the shower area.", alt: "Blue-grey wide-slat aluminium blind on a bathroom window" },
          },
          {
            code: "M-05", img: "catalog/maadani-ramadi-hammam.webp", colors: ["grey"],
            ar: { t: "معدني رمادي بشرائح رفيعة لحمّام", d: "شرائح رفيعة داخل فتحة نافذة الحمّام.", alt: "ستارة معدنية رمادي بشرائح رفيعة داخل فتحة نافذة حمّام" },
            en: { t: "Grey thin-slat aluminium, bathroom", d: "Thin slats inside the bathroom window recess.", alt: "Grey thin-slat aluminium blind inside a bathroom window recess" },
          },
        ],
      },
    ],
  },
  {
    id: "wooden",
    ar: {
      title: "ستائر خشبية (بليندات)",
      intro: "شرائح أفقية عريضة بلون الخشب بأشرطة قماش، تُميَّل لضبط الضوء. تُسعَّر بالمتر المربع.",
    },
    en: {
      title: "Wooden blinds",
      intro: "Wide horizontal wood-effect slats on fabric tapes that tilt to control light. Priced per square metre.",
    },
    typeHref: { ar: "/curtains/wooden/", en: "/en/wooden-blinds/" },
    prices: [{ priceId: "wooden", label: { ar: "خشبي", en: "Wooden" } }],
    groups: [
      {
        ar: "ألوان الخشبي",
        en: "Wooden blind colours",
        items: [
          {
            code: "K-01", img: "catalog/khashabi-ayyinat-alwan.webp", colors: ["brown", "white", "grey", "beige"],
            ar: { t: "ألوان الشرائح الخشبية", d: "أبيض وبني وعسلي ورمادي وأزرق رمادي وبني غامق.", alt: "عينات ستائر خشبية بشرائح عريضة بألوان أبيض وبني وعسلي ورمادي وبني غامق" },
            en: { t: "Wooden slat colours", d: "White, brown, honey, grey, blue-grey and dark brown.", alt: "Wooden blind samples with wide slats in white, brown, honey, grey and dark brown" },
          },
        ],
      },
    ],
  },
];
