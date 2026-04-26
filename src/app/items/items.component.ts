import { Component, inject, OnInit } from '@angular/core';
import { ItemService } from '../service/item.service';
import { Item } from '../model/item/item.model';

@Component({
  selector: 'app-items',
  imports: [],
  templateUrl: './items.component.html',
  styleUrl: './items.component.scss',
})
export class ItemsComponent implements OnInit {
  private readonly itemService: ItemService = inject(ItemService);

  public readonly items: Item[] = [];

  ngOnInit(): void {
      this.itemService.balls.subscribe((balls) => {
        console.log(`Balls:`, balls);
        this.items.push(...balls);
      });
  }
}
