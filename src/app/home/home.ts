import { Component, OnInit, OnDestroy } from '@angular/core';
import { DataService } from '../data';

@Component({
  selector: 'app-home',
  standalone: true,
  templateUrl: './home.html'
})
export class HomeComponent implements OnInit, OnDestroy {

  msg: string = '';

  constructor(private dataService: DataService) {
    console.log("HomeComponent: Constructor called");
  }

  ngOnInit() {
    console.log("HomeComponent: ngOnInit called");
    this.msg = this.dataService.getMessage();
  }

  ngOnDestroy() {
    console.log("HomeComponent: ngOnDestroy called");
  }
}
