import { client } from "@/sanity/lib/client";
import { groq } from "next-sanity";
import ProductPageClient from "./ProductPageClient";
import Product from "@/app/types/Product";

// ✅ FIX: add async + type Promise resolution
export default async function ProductPage(props: { params: Promise<{ slug: string }> }) {
  const { slug } = await props.params; // 👈 await because params is Promise

  const product: Product = await client.fetch(
    groq`*[_type == "product" && slug.current == $slug][0]{
      _id,
      name,
      "imageUrl": image.asset->url,
      price,
      description
    }`,
    { slug }
  );

  return <ProductPageClient product={product} />;
}
