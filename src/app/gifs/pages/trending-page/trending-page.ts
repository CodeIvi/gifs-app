import { Component, computed, inject, signal } from '@angular/core';
import { GifList } from '../../components/gif-list/gif-list';
import { GifService } from '../../services/gifs.service';



@Component({
  selector: 'trending-page',
  imports: [GifList],
  templateUrl: './trending-page.html',

})
export default class TrendingPage {

  gifsService = inject(GifService);


 }
