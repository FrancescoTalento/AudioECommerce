import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { About } from './pages/about/about';
import { Checkout } from './pages/checkout/checkout';
import { Contact } from './pages/contact/contact';
import { ProductCard } from './pages/ProductCategory/product-card/product-card';
import { ProductItem } from './pages/ProductItem/product-item';
import { ProductCategoryComponent } from './pages/ProductCategory/product-category-component';

export const routes: Routes = [
    {
        path:'',
        redirectTo: 'home',
        pathMatch: 'full'
    },
    {
        path: 'home',
        component: Home
    },
    {
        path: 'about',
        component: About
    },
    {
        path: 'checkout',
        component: Checkout
    },
    {
        path: 'contact',
        component: Contact
    },
    {
        path: 'productCategory/:type',
        component: ProductCategoryComponent,
    },
    {
        path: 'productCategory/:type/:productId',
        component: ProductItem
    }
    
];
