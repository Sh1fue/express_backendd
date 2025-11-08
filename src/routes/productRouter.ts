import {Router} from 'express'
import * as productController from '../Controllers/productController'


const router = Router();


router.get('/product', productController.getAllProducts);
router.post('/create', productController.createProduct);
