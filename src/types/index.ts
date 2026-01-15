export type ArticuloType = {
    id: number
    name: string
    image: string
    description: string
    price: number
}

export type CartItem = ArticuloType & {
    quantity: number
}