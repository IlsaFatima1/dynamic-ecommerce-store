import { sanityFetch } from "@/sanity/lib/fetch";
import Image from "next/image";
import { allProducts } from "@/sanity/lib/queries";
import Link from "next/link";

type Product ={
    _id : string;
    name: string;
    slug:{
        _type : "slug",
        current: string,
    },
    description: string;
    price: number;
    imageUrl: string;
}

export default async function homePage(){
const products : Product[] = await sanityFetch({query: allProducts})
return(
<div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 p-6">
  {products.map((product) => (
    <div
      key={product._id}
      className="border rounded-2xl bg-white p-5 flex flex-col items-center 
      shadow-2xl hover:shadow-[0_20px_40px_rgba(0,0,0,0.25)] 
      transition-all duration-300 hover:-translate-y-1.5 hover:scale-105"
      >
      <Link href={`/product/${product.slug.current}`}>
      <div className="w-full flex justify-center">
        <Image
          src={product.imageUrl}
          alt={product.name}
          height={200}
          width={300}
          className="rounded-lg object-cover"
        />
      </div>

      <h2 className="mt-4 text-center text-xl font-semibold text-gray-800">
        {product.name}
      </h2>

      <h2 className="mt-2 text-center text-lg font-bold text-green-600">
        ${product.price}
      </h2>

      
           </Link>
    </div>
  ))}
</div>)}
