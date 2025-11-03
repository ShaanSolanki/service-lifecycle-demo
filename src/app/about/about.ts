import { Component, OnInit, OnDestroy } from '@angular/core';
import { DataService } from '../data';

@Component({
  selector: 'app-about',
  standalone: true,
  templateUrl: './about.html'
})
export class AboutComponent implements OnInit, OnDestroy {

  msg: string = '';

  constructor(private dataService: DataService) {
    console.log("AboutComponent: Constructor called");
  }

  ngOnInit() {
    console.log("AboutComponent: ngOnInit called");
    this.msg = this.dataService.getMessage();
  }

  ngOnDestroy() {
    console.log("AboutComponent: ngOnDestroy called");
  }
}
