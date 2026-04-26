import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Item } from '../model/item/item.model';

@Injectable({
  providedIn: 'root',
})
export class ItemService {
  private _BALLS: Item[] = [
    { id: 19, name: 'Beast Ball', image_url: '/items/ball/beast.png' },
    { id: 20, name: 'Cherish Ball', image_url: '/items/ball/cherish.png' },
    { id: 6, name: 'Dive Ball', image_url: '/items/ball/dive.png' },
    { id: 22, name: 'Dream Ball', image_url: '/items/ball/dream.png' },
    { id: 7, name: 'Dusk Ball', image_url: '/items/ball/dusk.png' },
    { id: 26, name: 'Fast Ball', image_url: '/items/ball/fast.png' },
    { id: 27, name: 'Feather Ball', image_url: '/items/ball/feather.png' },
    { id: 28, name: 'Friend Ball', image_url: '/items/ball/friend.png' },
    { id: 29, name: 'Gigaton Ball', image_url: '/items/ball/gigaton.png' },
    { id: 2, name: 'Great Ball', image_url: '/items/ball/great.png' },
    { id: 8, name: 'Heal Ball', image_url: '/items/ball/heal.png' },
    { id: 30, name: 'Heavy Ball', image_url: '/items/ball/heavy.png' },
    { id: 31, name: 'Hisuian Great Ball', image_url: '/items/ball/hisuian-great.png' },
    { id: 32, name: 'Hisuian Heavy Ball', image_url: '/items/ball/hisuian-heavy.png' },
    { id: 33, name: 'Hisuian Poké Ball', image_url: '/items/ball/hisuian-poke.png' },
    { id: 34, name: 'Hisuian Ultra Ball', image_url: '/items/ball/hisuian-ultra.png' },
    { id: 35, name: 'Jet Ball', image_url: '/items/ball/jet.png' },
    { id: 36, name: 'Leaden Ball', image_url: '/items/ball/leaden.png' },
    { id: 15, name: 'Level Ball', image_url: '/items/ball/level.png' },
    { id: 37, name: 'Love Ball', image_url: '/items/ball/love.png' },
    { id: 16, name: 'Lure Ball', image_url: '/items/ball/lure.png' },
    { id: 14, name: 'Luxury Ball', image_url: '/items/ball/luxury.png' },
    { id: 4, name: 'Master Ball', image_url: '/items/ball/master.png' },
    { id: 17, name: 'Moon Ball', image_url: '/items/ball/moon.png' },
    { id: 10, name: 'Nest Ball', image_url: '/items/ball/nest.png' },
    { id: 9, name: 'Net Ball', image_url: '/items/ball/net.png' },
    { id: 38, name: 'Origin Ball', image_url: '/items/ball/origin.png' },
    { id: 21, name: 'Park Ball', image_url: '/items/ball/park.png' },
    { id: 1, name: 'Poké Ball', image_url: '/items/ball/poke.png' },
    { id: 5, name: 'Premier Ball', image_url: '/items/ball/premier.png' },
    { id: 11, name: 'Quick Ball', image_url: '/items/ball/quick.png' },
    { id: 12, name: 'Repeat Ball', image_url: '/items/ball/repeat.png' },
    { id: 39, name: 'Safari Ball', image_url: '/items/ball/safari.png' },
    { id: 18, name: 'Sport Ball', image_url: '/items/ball/sport.png' },
    { id: 40, name: 'Strange Ball', image_url: '/items/ball/strange.png' },
    { id: 13, name: 'Timer Ball', image_url: '/items/ball/timer.png' },
    { id: 3, name: 'Ultra Ball', image_url: '/items/ball/ultra.png' },
    { id: 25, name: 'Wing Ball', image_url: '/items/ball/wing.png' },
  ]

  public get balls(): Observable<Item[]> {
    return of(this._BALLS);
  }
}
