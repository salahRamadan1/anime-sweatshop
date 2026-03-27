// src/utils/shareProduct.js
import { toast } from "react-hot-toast";

function absUrl(url) {
  if (!url) return "";
  // لو عندك صور Cloudinary already absolute هترجع زي ما هي
  if (url.startsWith("http")) return url;
  return window.location.origin + url;
}

async function fileFromImageUrl(imageUrl, filename = "product.jpg") {
  const res = await fetch(imageUrl, { mode: "cors" });
  const blob = await res.blob();
  return new File([blob], filename, { type: blob.type || "image/jpeg" });
}

export async function shareProduct({
  title,
  description,
  url,
  imageUrl,
  priceText, // مثال: "150 EGP"
}) {
  const finalUrl = url || window.location.href;
  const text = `${title || ""}${priceText ? `\n${priceText}` : ""}${description ? `\n${description}` : ""}\n${finalUrl}`;

  // ✅ 1) Web Share (لو موجود)
  try {
    // محاولة مشاركة صورة كملف (مش مضمونة لكل الأجهزة/التطبيقات)
    if (imageUrl && navigator.canShare) {
      try {
        const file = await fileFromImageUrl(absUrl(imageUrl));
        const dataWithFile = { title: title || "Product", text, files: [file] };

        if (navigator.canShare(dataWithFile)) {
          await navigator.share(dataWithFile);
          toast.success("Shared ✅");
          return;
        }
      } catch {
        // فشل مشاركة الملف؟ هنكمل مشاركة نص + لينك
      }
    }

    if (navigator.share) {
      await navigator.share({ title: title || "Product", text, url: finalUrl });
      toast.success("Shared ✅");
      return;
    }
  } catch {
    // نكمل fallback
  }

  // ✅ 2) Fallback: افتح واتساب برسالة جاهزة (لينك + نص)
  const wa = `https://wa.me/?text=${encodeURIComponent(text)}`;
  window.open(wa, "_blank", "noopener,noreferrer");
}
