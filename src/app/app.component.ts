import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  //this is the parent component declared variable.Will show this variable in child.component
  //To show this, we add @Input syntax(to see more about @Input, check in the child.component)
  coursename   = "Angular Data Communication";
  TrainingLoc = "";
  Salary = "";

  //For Parent to Child Data Passing
  getLoc(value: any)
  {
    console.log("Received Loctn from child")
    console.log(value);
    this.TrainingLoc = value;
  }
  // getSalary(salary:any)
  // {
  //   this.Salary(salary);
  // }
}
