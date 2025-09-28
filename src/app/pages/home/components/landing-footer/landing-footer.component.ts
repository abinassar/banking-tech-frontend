import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FlexLayoutModule } from '@angular/flex-layout';
import { MatTooltipModule } from '@angular/material/tooltip';

@Component({
  selector: 'app-landing-footer',
  templateUrl: './landing-footer.component.html',
  styleUrls: ['./landing-footer.component.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FlexLayoutModule,
    MatTooltipModule
  ]
})
export class LandingFooterComponent implements OnInit {

  socialMediaIcons: {
    name: string,
    path: string
  }[] = [
    {
      name: 'Instagram',
      path: 'assets/images/instagram-brands-solid-full.svg'
    },
    {
      name: 'Facebook',
      path: 'assets/images/facebook-brands-solid-full.svg'
    },
    {
      name: 'Tik Tok',
      path: 'assets/images/tiktok-brands-solid-full.svg'
    },
    {
      name: 'Discord',
      path: 'assets/images/discord-brands-solid-full.svg'
    },
    {
      name: 'Telegram',
      path: 'assets/images/telegram-brands-solid-full.svg'
    },
  ]

  constructor() { }

  ngOnInit(): void {
  }

}
