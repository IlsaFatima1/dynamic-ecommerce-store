import Product from "../types/Product"

export const addToCart = (product :Product) => {
    const cart : Product[] = JSON.parse(localStorage.getItem('cart') || '[]')

    const existingProductIndex = cart.findIndex(item => item._id === product._id)
    if (existingProductIndex > -1){
        cart[existingProductIndex].stock += 1
    }
    else{
        cart.push({
                ...product, stock: 1
            })
    }
    localStorage.setItem('cart', JSON.stringify(cart))
}

export const removeItems = (productId: string) => {
    let cart :Product[] = JSON.parse(localStorage.getItem('cart') || '[]')

    cart= cart.filter(item => item._id !== productId)
    localStorage.setItem('cart',JSON.stringify(cart))
}

export const updateQuantity = (productId:string, quantity: number) => {
    let cart : Product[] = JSON.parse(localStorage.getItem('cart') || '[]')

    const productIndex = cart.findIndex(item => item._id === productId)
    if(productIndex > -1){
        cart[productIndex].stock = quantity

    }
    localStorage.setItem('cart', JSON.stringify(cart))
}
 export const getCartItem = (): Product[] => {
 return JSON.parse(localStorage.getItem('cart') || '[]')
}


