import { Component, EventEmitter, Input ,Output} from '@angular/core';

@Component({
  selector: 'app-child',
  templateUrl: './child.component.html',
  styleUrls: ['./child.component.css']
})
export class ChildComponent {
  //Syntax: @Input('somerefname') localref : datatype;
  //Shows error for localref(studCourseName). So, we add "strictPropertyInitialization" : false; in tsconfig.ts file.
  //Should add this [CourseName] which is somerefname mentioned in paranthesis 
  // with property binding in the app.component.html(parent) file and assign coursename(variable which is declared in the parent component.)
  @Input('CourseName') studCourseName: string;

  //@Output('locationemitter') LocationEmittor = new EventEmitter();  //without value
  @Output('locationemitter') LocationEmittor = new EventEmitter<string>(); //<any> when we don't know specific datatype.
  //@Output('salaryemitter') SalaryEmittor = new EventEmitter<any>(); //<any> when we don't know specific datatype.

  //Location = "Banglore";

evntbtn()
{
  //this.studCourseName = this.studCourseName + " Advance";
  this.studCourseName = "ASP.NET with Angular";
}


evntPstLocation()
{
  //this.LocationEmittor.emit();  //Didn't pass value.
  this.LocationEmittor.emit("Banglore");  // passing value.
  
}
// salarydetails()
// {
//   this.LocationEmittor.emit(5000);
}

