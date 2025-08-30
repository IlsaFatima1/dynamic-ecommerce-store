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
    stock: number
}
export default Product
