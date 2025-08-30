import { defineQuery } from "next-sanity"

export const allProducts= defineQuery(
    `*[_type == "product"]{
    _id,
    name,
    slug,
    description,
    price,
    discountPercentage,
    priceWithoutDiscount,
    rating,
    ratingCount,
    tags,
    sizes,
    "imageUrl" : image.asset->url,
}`
)

export const fourproducts = defineQuery(
    `*[_type == "product"][0...3]{
    _id,
    name, 
    slug,
    description, 
    price,
    discountPercentage, 
    priceWithoutDiscount,
    rating,
    ratingCount,
    tags,
    sizes,
    "imageUrl" : image.asset->url,
 } `
)