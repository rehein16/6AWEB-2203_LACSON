import { AsyncPipe, DatePipe, UpperCasePipe, CurrencyPipe, SlicePipe, DecimalPipe, PercentPipe, JsonPipe, TitleCasePipe } from '@angular/common';
import { Component } from '@angular/core';
import { interval } from 'rxjs';
import { map } from 'rxjs/operators';

@Component({
  selector: 'app-pipes-demo',
  standalone: true,
  imports: [
    DatePipe,
    UpperCasePipe,
    AsyncPipe,
    CurrencyPipe,
    SlicePipe,
    DecimalPipe,
    PercentPipe,
    JsonPipe,
    TitleCasePipe
  ],
  templateUrl: './pipes-demo.html',
  styleUrl: './pipes-demo.css',
})
export class PipesDemo {
  presentDate = new Date();
  price: number = 20000;

  // High-End Collection for SlicePipe
  Fruits = ["Day-Date", "Submariner", "Explorer", "GMT-Master", "Daytona", "Sky-Dweller"];

  decimalNum1: number = 8.7589623;
  growthRate: number = 0.7456;

  // Professional Metadata for JsonPipe
  rawMetadata: any = {
    movement: "Perpetual, mechanical",
    calibre: "3235, Manufacture",
    precision: "+2/-2 sec/day",
    certification: "Superlative Chronometer"
  };

  rawProjectName: string = "the pipe room superlative collection";

  time$ = interval(1000).pipe(
    map(() => new Date())
  );
}
