import { Component, signal, inject } from '@angular/core';
import { AuthService } from './service/auth';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-root',
  imports: [CommonModule,ReactiveFormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  private readonly auth = inject(AuthService);
  private readonly fb = inject(FormBuilder);

  protected readonly title = signal('api-testing');
  

registerForm!:FormGroup ;
  companyType:any[]=[];
  sector:any[]=[];
  countryList:any[]=[];
  textService:any[]=[];
  employeeList:any[]=[];
  subscriptionPlan:any[]=[];
  ipAddress: string = '';
  private readonly http = inject(HttpClient);
  constructor() {

  }

ngOnInit(){
   this.fetchregisterForm();
   this.fetchData();
   this.setupNetworkChangeListener();
}

setupNetworkChangeListener() {
  // Listen for the generic online event
  window.addEventListener('online', () => {
    console.log('Network connected, refreshing IP...');
    this.fetchIp();
  });

  // Listen for more specific connection changes if supported
  if ((navigator as any).connection) {
    (navigator as any).connection.addEventListener('change', () => {
      console.log('Connection type changed, refreshing IP...');
      this.fetchIp();
    });
  }
}

fetchData() {
  
  this.fetchcompanyType();
  this.fetchSector();
  this.fetchCountryList();
  this.fetchTextService();
  this.fetchEmployeeList();
  this.fetchSubscriptionPlan();
  this.fetchIp();
  

}

fetchregisterForm(){
  this.registerForm=this.fb.group({
    companyType:[''],
    sector:[''],
    countryList:[''],
    country:[''],
    phone:[''],
    textServiceType:[''],
    employeeList:[''],
    subscriptionPlan:['']
  })
}
fetchcompanyType(){
    this.auth.getCompanyType().subscribe({
      next:(res:any)=>{
        this.companyType=res;
      },
      error:(err:any)=>{
        console.log(err);
      }
    })
}

fetchSector(){
  this.auth.getSector().subscribe({
    next:(res:any)=>{
      this.sector=res;
    },
    error:(err:any)=>{
      console.log(err);
    }
  })
}

fetchCountryList(){
  this.auth.getCountryList().subscribe({
    next:(res:any)=>{
      this.countryList=res;
      setTimeout(() => {
        console.log(this.countryList);
      }, 1000);
    },
    error:(err:any)=>{
      console.log(err);
    }
  })
}

fetchTextService(){
  this.auth.getTextService().subscribe({
    next:(res:any)=>{
      this.textService = res.filter((item: any) => item.key===1||item.key===2);
      
      
    },
    error:(err:any)=>{
      console.log(err);
    }
  })
}

  fetchEmployeeList(){
    this.auth.getEmployeeList().subscribe({
      next:(res:any)=>{
        this.employeeList=res;
      },
      error:(err:any)=>{
        console.log(err);
      }
    })
  }

  fetchSubscriptionPlan(){
    this.auth.getSubscriptionPlan().subscribe({
      next:(res:any)=>{
        this.subscriptionPlan = res.filter((item: any) => 
          item.name === 'Premium' || item.name === 'Enterprise'
        );
      },
      error:(err:any)=>{
        console.log(err);
      }
    })
  }

  fetchIp() {
    this.http.get<{ip: string}>('https://api.ipify.org?format=json').subscribe({
      next: (res) => {
        this.ipAddress = res.ip;
        console.log('User IP Address:', this.ipAddress);
      },
      error: (err) => console.error('Error fetching IP:', err)
    });
  }

  onSubmit() {
    if (this.registerForm.valid) {
      console.log('Form data submitted:', this.registerForm.value);
      
    }
  }
}