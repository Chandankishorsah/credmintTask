import { NgClass, NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { SlickCarouselModule } from 'ngx-slick-carousel';

interface PromoCountdown {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}
interface PromoProduct {
  id: number;
  title: string;
  currentPrice: number;
  oldPrice?: number;
  discountLabel: string; // "-15%", "-12%" etc.
  sold: number;
  stock: number;
  image: string;
  countdown: PromoCountdown;
}
@Component({
  selector: 'app-shop-categories',
  standalone: true,
  imports: [SlickCarouselModule,NgClass,NgIf],
  templateUrl: './shop-categories.component.html',
  styleUrl: './shop-categories.component.scss'
})
export class ShopCategoriesComponent {
categories = [
  { icon: 'bi-house-door', title: 'Real Estate' },
  { icon: 'bi-cpu', title: 'Technology', active: true },
  { icon: 'bi-watch', title: 'Watch' },
  { icon: 'bi-eyeglasses', title: 'Glasses' },
  { icon: 'bi-brush', title: 'Cosmetic' },
  { icon: 'bi-cup-straw', title: 'Food High Grade' }
];


categoryConfig = {
  slidesToShow: 6,
  slidesToScroll: 1,
  arrows: true,
  dots: false,
  infinite: false,
  responsive: [
    { breakpoint: 992, settings: { slidesToShow: 3 } },
    { breakpoint: 576, settings: { slidesToShow: 2 } }
  ]
};
products = [
  {
    title: "Apple Macbook Pro 2019 MVY42SA/A",
    price: "2013.54",
    image: "laptops.jpg",
    badge: "New",
    badgeType: "New"
  },
  {
    title: "Apple Watch Series 5 MWV62VN/A",
    price: "517.79",
        image: "laptops.jpg",

    badge: "Favorite",
    badgeType: "Favorite"
  },
  {
    title: "Apple Macbook Air (2020)",
    price: "1099",
        image: "laptops.jpg",

    badge: "-15%",
    badgeType: "-15%"
  },
  {
    title: "Hand Watch Rossini – 5395DTG",
    price: "193.31",
    image: "watch.jpg",
    badge: "Sold Out",
    badgeType: "Sold Out"
  }
];


productConfig = {
  slidesToShow: 4,
  slidesToScroll: 1,
  arrows: true,
  dots: false,
  infinite: false
};
promoCards = [
  {
    tag: "Hot Deal",
    title: "TOURS SAFE<br/>TRUE DISCOUNT",
    button: "Order Now"
  },
  {
    tag: "New Product",
    title: "EXPERIENCE TECHNOLOGY<br/>RELAX HIGHTLY",
    button: "Order Now"
  }
];

promoProducts: PromoProduct[] = [
    {
      id: 1,
      title: 'Apple Macbook Air MWTJ2SA/A Space Grey (2020)',
      currentPrice: 1099,
      oldPrice: 1193.21,
      discountLabel: '-15%',
      sold: 700,
      stock: 300,
      image: 'laptops.jpg',
      countdown: { days: 123, hours: 42, minutes: 0, seconds: 8 },
    },
    {
      id: 2,
      title: 'Apple Watch Series 5 MWV62VN/A',
      currentPrice: 514.51,
      oldPrice: 530.06,
      discountLabel: '-12%',
      sold: 700,
      stock: 300,
      image: 'laptops.jpg',
      countdown: { days: 123, hours: 42, minutes: 0, seconds: 8 },
    },
    // aur bhi items add kar sakta hai…
  ];

  promoSlideConfig = {
    slidesToShow: 2,
    slidesToScroll: 1,
    arrows: false, // arrows hum khud upar laga rahe
    dots: false,
    infinite: false,
    speed: 400,
    responsive: [
      {
        breakpoint: 992,
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  };

  getSoldPercent(p: PromoProduct): number {
    const total = p.sold + p.stock;
    return total ? (p.sold / total) * 100 : 0;
  }

  onSeeAll() {
    // yaha baad me router / event emit kar sakta hai
    console.log('See All clicked');
  }

}
