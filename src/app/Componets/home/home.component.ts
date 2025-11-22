import { Component } from '@angular/core';
import { SectionPromosComponent } from "../section-promos/section-promos.component";
import { ShopCategoriesComponent } from '../shop-categories/shop-categories.component';
import { FooterComponent } from '../footer/footer.component';
import { NgFor, NgIf, NgClass } from '@angular/common';
import { SlickCarouselModule } from 'ngx-slick-carousel';
interface TechProduct {
  id: number;
  title: string;
  price: number;
  oldPrice?: number;
  seller: string;
  badgeType: string | null;
  badgeText?: string;
  category: string;
}
@Component({
  selector: 'app-home',
  standalone: true,
  imports: [SectionPromosComponent,ShopCategoriesComponent,FooterComponent, NgClass,SlickCarouselModule,NgFor,NgIf],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {
tabs = [
    { key: 'all', label: 'All' },
    { key: 'smartwatch', label: 'Smart Watch' },
    { key: 'laptop', label: 'Laptop' },
    { key: 'tablet', label: 'Tablet' },
    { key: 'desktop', label: 'Desktop' },
    { key: 'accessories', label: 'Accessories' }
  ];

  selected = 'all';

  products: TechProduct[] = [
    { id: 1, title: 'Apple Macbook Pro 2019', price: 2013.54, seller: 'Co., Ltd Minnie Li', badgeType: 'new', badgeText: 'New', category: 'laptop' },
    { id: 2, title: 'Apple Watch Series 5', price: 517.79, seller: '247 Store', badgeType: 'favorite', badgeText: 'Favorite', category: 'smartwatch' },
    { id: 3, title: 'Macbook Air 2020 Gray', price: 1099, oldPrice: 1193.71, seller: 'Kimpine Calculator', badgeType: 'discount', badgeText: '-15%', category: 'laptop' },
    { id: 4, title: 'Macbook Pro 2020', price: 2142.98, seller: 'Co., Ltd Minnie Li', badgeType: null, category: 'laptop' },
    { id: 5, title: 'Apple Watch Series 5', price: 193.31, seller: 'Kimpine Calculator', badgeType: 'soldout', badgeText: 'Sold Out', category: 'smartwatch' },
    { id: 6, title: 'Logitech B175 Wireless Mouse', price: 15.86, seller: 'Co., Ltd Minnie Li', badgeType: null, category: 'accessories' }
  ];

  productConfig = {
    slidesToShow: 4,
    slidesToScroll: 1,
    infinite: false,
    arrows: true,
    // nextArrow: '<button class="slick-next-btn"><i class="bi bi-chevron-right"></i></button>',
    // prevArrow: '<button class="slick-prev-btn"><i class="bi bi-chevron-left"></i></button>',
    responsive: [
      { breakpoint: 992, settings: { slidesToShow: 2 } },
      { breakpoint: 768, settings: { slidesToShow: 1 } }
    ]
  };

  filtered() {
    return this.selected === 'all'
      ? this.products
      : this.products.filter(p => p.category === this.selected);
  }

  selectTab(tab: string) {
    this.selected = tab;
  }



  slideConfig = {
    slidesToShow: 6,
    slidesToScroll: 2,
    infinite: false,
    arrows: true,
    dots: false,
    responsive: [
      {
        breakpoint: 1200,
        settings: { slidesToShow: 4 }
      },
      {
        breakpoint: 992,
        settings: { slidesToShow: 3 }
      },
      {
        breakpoint: 768,
        settings: { slidesToShow: 2 }
      },
      {
        breakpoint: 576,
        settings: { slidesToShow: 1 }
      }
    ]
  };

  sections = [
    {
      title: 'Watch',
      tabs: ['All', 'Men\'s watch', 'Women\'s Watches', 'Smart watch'],
      products: [
        {
          badge: '- 49%', badgeType: 'danger',
          imageRatio: '1:1',
          title: 'Apple Watch Series 5 MWV62VN/A',
          price: 514.51,
          oldPrice: 259.24,
          seller: 'Co., Ltd Minie Li'
        },
        {
          badge: '- 12%', badgeType: 'warning',
          imageRatio: '1:1',
          title: 'Hand Watch Rossini – 1328W01A',
          price: 146.71,
          oldPrice: 94.32,
          seller: 'Co., Ltd SMART MARKETING'
        },
        {
          badge: '- 5%', badgeType: 'warning',
          imageRatio: '1:1',
          title: 'Hand Watch Rossini – 5395T01G',
          price: 183.64,
          oldPrice: 103.31,
          seller: 'Co., Ltd Minie Li'
        },
        {
          badge: 'New', badgeType: 'success',
          imageRatio: '1:1',
          title: 'Hand Watch Swiss Alpine Military – 32931.537',
          price: 215.31,
          seller: 'Co., Ltd SMART MARKETING'
        },
        {
          badge: 'New', badgeType: 'success',
          imageRatio: '1:1',
          title: 'Watch For Man Larmes LM-TF004.0749G.211.4NB',
          price: 73.01,
          seller: 'Mobile World'
        },
        {
          imageRatio: '1:1',
          title: 'Hand Watch For Man Citizen BI5000-87L',
          price: 66.79,
          seller: 'Co., Ltd Minie Li'
        }
      ]
    },

    {
      title: 'Cosmetics',
      tabs: ['All', 'Lotion', 'Mask', 'Perfume'],
      products: [
        {
          badge: 'New', badgeType: 'success',
          imageRatio: '1:1',
          title: 'CIC2 Skin Decode Kit',
          price: 690.38,
          seller: 'Co., LTD Baby Girl'
        },
        {
          badge: 'Favorite', badgeType: 'warning',
          imageRatio: '1:1',
          title: 'Angel Whitening Treatment Lotion',
          price: 132.90,
          seller: 'Co., Ltd Beautyful Face'
        },
        {
          badge: 'Sold Out', badgeType: 'secondary',
          imageRatio: '1:1',
          title: 'Sunscreen moisturizing intensify',
          price: 69.04,
          seller: 'Co., LTD Baby Girl'
        },
        {
          imageRatio: '3:2',
          title: 'Anti-allergy serum',
          price: 132.90,
          seller: 'Co., Ltd Byware Cosmetic'
        }
      ]
    }
  ];
}
