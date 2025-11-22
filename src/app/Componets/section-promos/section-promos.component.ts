import { Component, ViewEncapsulation } from '@angular/core';
import { SlickCarouselModule } from 'ngx-slick-carousel';

@Component({
  selector: 'app-section-promos',
  standalone: true,
  imports: [SlickCarouselModule],
  templateUrl: './section-promos.component.html',
  styleUrl: './section-promos.component.scss',
  encapsulation: ViewEncapsulation.None
  
})
export class SectionPromosComponent {
 bottomCards = [
    { title: 'Drunkenness', subtitle: 'Deep Flavor', tag: 'Wine' },
    { title: 'MAXIMI', subtitle: 'Sale 50%', tag: 'Cosmetic' },
    { title: 'Authentic', subtitle: 'Sale off 50%', tag: 'Sunglasses' },
    { title: 'Clean hands', subtitle: 'Clean bacteria', tag: 'Hand Wash' },
    { title: 'Nice bag', subtitle: 'Nice style', tag: 'Fashion' }
  ];
  //  slideConfig = {
  //   slidesToShow: 1,
  //   slidesToScroll: 1,
  //   autoplay: false,
  //   autoplaySpeed: 4000,
  //   infinite: true,
  //   arrows: true,
  //   dots: false,
  //   centorMode: true,
  //   padding: '0px',
  //   pauseOnHover: false
  // };
  slides = [
  {
    tag: "New Product",
    title: "HAND WATCH<br/>ROSSINI",
    image: "watch1.jpg"
  },
  {
    tag: "Featured",
    title: "SMART WATCH<br/>ALPHA",
    image: "watch.jpg"
  },
  {
    tag: "Hot",
    title: "LUXURY<br/>COLLECTION",
    image: "watch1.jpg"
  }
];

slideConfig = {
  slidesToShow: 1,
  slidesToScroll: 1,
  dots: false,
  arrows: true,
  autoplay: false,
  infinite: true
};
bottomSlideConfig = {
  slidesToShow: 4,
  slidesToScroll: 1,
  dots: false,
  arrows: true,
  infinite: true,
  speed: 500,
  responsive: [
    {
      breakpoint: 992,
      settings: {
        slidesToShow: 2,
      }
    },
    {
      breakpoint: 576,
      settings: {
        slidesToShow: 1,
      }
    }
  ]
};


}
