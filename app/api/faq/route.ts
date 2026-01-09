import faqs from "@/data/faq.json";

export function GET() {
  return Response.json(faqs);
}
