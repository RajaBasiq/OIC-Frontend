import { Component } from '@angular/core';
import { AuthService } from '../../service/auth-service';


@Component({
  selector: 'app-navigation',
  templateUrl: './navigation.component.html',
  styleUrls: ['./navigation.component.scss']
})
export class NavigationComponent 
{
  loggedInUser:string="Guest"
  constructor(private auth: AuthService){}
  ngOnInit(): void 
  {
    this.loggedInUser=this.auth.getUsername();
  }

}
