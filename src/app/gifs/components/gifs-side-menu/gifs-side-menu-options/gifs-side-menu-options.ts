import { Component, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { Gif } from 'src/app/gifs/interfaces/gif.interface';
import { GifService } from 'src/app/gifs/services/gifs.service';

interface MenuOption {
  icon: string;
  label: string;
  route: string;
  subLabel: string;
}
@Component({
  selector: 'gifs-side-menu-options',
  imports: [RouterLink,RouterLinkActive],
  templateUrl: './gifs-side-menu-options.html',

})
export class GifsSideMenuOptions {

  gifService = inject(GifService);




  menuOptions: MenuOption[] = [
    {
    icon:'fa-solid fa-chart-line',
    label: 'Trending',
    subLabel:'Gifs populares',
    route: '/dashboard/trending'
    },

    {
    icon:'fa-solid fa-magnifying-glass',
    label: 'Buscador',
    subLabel:'Buscar Gifs',
    route: '/dashboard/search'
    }
  ]
}
