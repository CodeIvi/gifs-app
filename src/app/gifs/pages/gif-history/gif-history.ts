import { ChangeDetectionStrategy, Component, computed, inject} from '@angular/core';
import {toSignal} from '@angular/core/rxjs-interop'
import { ActivatedRoute, Params } from '@angular/router';
import { map, Observable } from 'rxjs';
import { GifService } from '../../services/gifs.service';
import { GifList } from '../../components/gif-list/gif-list';

@Component({
  selector: 'app-gif-history',
  imports: [GifList],
  templateUrl: './gif-history.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class GifHistory {

  gifService = inject(GifService);

  query = toSignal(
    inject(ActivatedRoute).params.pipe(
          map((params)=> params['query'])
    )

  );

  gifsByKey = computed(()=> this.gifService.getHistoryGifs(this.query()));





}

