import { renderToBuffer } from "@react-pdf/renderer";
import type { NextRequest } from "next/server";
import { CvDocument } from "@/lib/cv-document";
import { cvFileName, type Locale } from "@/lib/content";

export async function GET(request: NextRequest) {
  const locale: Locale =
    request.nextUrl.searchParams.get("lang") === "en" ? "en" : "fr";
  const buffer = await renderToBuffer(<CvDocument locale={locale} />);

  return new Response(new Uint8Array(buffer), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="${cvFileName(locale)}"`,
      "Cache-Control": "no-store",
    },
  });
}
