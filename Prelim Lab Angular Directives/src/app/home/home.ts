import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router'; // <-- ADD THIS IMPORT

@Component({
  selector: 'app-home',
  imports: [RouterLink, RouterLinkActive], // <-- ADD THESE TO IMPORTS
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {

}
