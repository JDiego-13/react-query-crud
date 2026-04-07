import axios from 'axios'

const productsAPI = axios.create({
    baseURL: 'http://localhost:3000'
})

export const getProducts = async () => {
    const res = await productsAPI.get('/products')
    console.log(res)
    return res.data;
}

export const createProduct = (product) => productsAPI.post('/products', product)

export const deleteProduct = id => productsAPI.delete(`/products/${id}`)

export const updateProduct = (product) => productsAPI.put(`/${product.id}`, product)