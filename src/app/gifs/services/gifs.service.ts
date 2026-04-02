import { HttpClient } from '@angular/common/http'
import{computed, effect, inject, Injectable, signal} from '@angular/core'
import { environment } from '@environments/environment'
import type { GiphyResponse } from '../interfaces/giphy.interfaces';
import { Gif } from '../interfaces/gif.interface';
import { GifMapper } from '../mapper/gif.mapper';
import { map, Observable, tap } from 'rxjs';
import { JsonPipe } from '@angular/common';


const loadFromLocalStorage = () =>{
   const gifsFromLocalStorage = localStorage.getItem("gifs") ?? '{}';
   const gif = JSON.parse(gifsFromLocalStorage);
   return gif;
  }

@Injectable({providedIn:'root'})
export class GifService{


  private http = inject(HttpClient)

  trendingGifs = signal<Gif[]>([]);
  trendingGifsLoading = signal(true);
  searchGifs= signal<Gif[]>([]);
  searchGifsLoading = signal(true);


  searchHistory = signal<Record<string,Gif[]>>(loadFromLocalStorage());
  searchHistoryKeys = computed(()=>Object.keys(this.searchHistory()))

  constructor(){
    this.loadTrendingGifs();
  }

  saveToLocalStorage = effect(()=>{
    const historyString = JSON.stringify(this.searchHistory());
    localStorage.setItem("gifs",historyString);
  })



  loadTrendingGifs(){
      this.http.get<GiphyResponse>(`${environment.giphyUrl}/gifs/trending`,{
      params:{
        api_key: environment.giphyApiKey,
        limit:20,
      },
    }).subscribe((resp)=>{
      const gifs = GifMapper.mapGiphyItemToGifArray(resp.data);
      this.trendingGifs.set(gifs);
      this.trendingGifsLoading.set(false);
    })

  }

  loadSearchGifs(query:string){
    return this.http.get<GiphyResponse>(`${environment.giphyUrl}/gifs/search`,{
      params:{
        api_key: environment.giphyApiKey,
        limit:20,
        q:query,
      },
    }).pipe(
         map( ({data}) => data),
         map((items)=>GifMapper.mapGiphyItemToGifArray(items)),

         //Historial
         tap(items=>{

          this.searchHistory.update( (history) =>({
            ...history,
            [query.toLowerCase()]: items,
          }));
         })
    );
    // .subscribe((resp)=>{
    //   const gifs = GifMapper.mapGiphyItemToGifArray(resp.data);
    //   console.log({search:gifs})
    // })

  }

  getHistoryGifs(query:string):Gif[]{
    return this.searchHistory()[query]?? [];
  }



}

