// Simulamos la base de datos para no necesitar el archivo real
jest.mock('../../database', () => ({
    prepare: () => ({
        all: () => [{ id: 1, name: 'Laptop', price: 999, stock: 5 }],
        run: () => {},
        get: () => ({ id: 1, name: 'Laptop', price: 999, stock: 5 })
    })
}));

const productController = require('../../controllers/productController');

describe('productController', () => {

    test('listProducts debe renderizar la vista products con los productos', () => {
        const req = {};
        const res = {
            render: jest.fn()
        };

        productController.listProducts(req, res);

        expect(res.render).toHaveBeenCalledWith('products', {
            products: [{ id: 1, name: 'Laptop', price: 999, stock: 5 }]
        });
    });

    test('deleteProduct debe redirigir a /products', () => {
        const req = { params: { id: '1' } };
        const res = {
            redirect: jest.fn()
        };

        productController.deleteProduct(req, res);

        expect(res.redirect).toHaveBeenCalledWith('/products');
    });

});