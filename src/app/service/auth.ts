import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  getcompanyTypeApiUrl: string = 'https://devapi.esmacs.com/api/1.0/getCompanyType';
  getEmployeeListApiUrl="https://devapi.esmacs.com/api/1.0/getNoofEmployees";
  getSectorApiUrl:string="https://devapi.esmacs.com/api/1.0/getSector";
  getTextServiceApiUrl="https://devapi.esmacs.com/api/1.0/getTextServiceType"
  getCountryListApiUrl:string="https://devapi.esmacs.com/api/1.0/getCountryList"
  getSubscriptionPlanApiUrl:string="https://devapi.esmacs.com/api/1.0/getSubscriptionPlanInfo"
   constructor(private http:HttpClient){}

   
   getCompanyType():Observable<any>{
    const headers=new HttpHeaders({
    'api-key':'QDFJ3GOyHB2GJbPDweg5C7iNmnl615EX22CeihIT'
    })
    return this.http.get<any>(this.getcompanyTypeApiUrl,{headers})
   }



  
  getSector(){
    const headers=new HttpHeaders({
    'api-key':'QDFJ3GOyHB2GJbPDweg5C7iNmnl615EX22CeihIT'
    })
    return this.http.get<any>(this.getSectorApiUrl,{headers})
  }



  getCountryList(){
     const headers=new HttpHeaders({
    'api-key':'QDFJ3GOyHB2GJbPDweg5C7iNmnl615EX22CeihIT'
    })
    return this.http.get<any>(this.getCountryListApiUrl,{headers})
  }

  
  getTextService(){
    const headers=new HttpHeaders({
    'api-key':'QDFJ3GOyHB2GJbPDweg5C7iNmnl615EX22CeihIT'
    })
    return this.http.get<any>(this.getTextServiceApiUrl,{headers})
  }
  
  getEmployeeList(){
    const headers=new HttpHeaders({
    'api-key':'QDFJ3GOyHB2GJbPDweg5C7iNmnl615EX22CeihIT'
    })
    return this.http.get<any>(this.getEmployeeListApiUrl,{headers})
  }

  getSubscriptionPlan(){
    const headers=new HttpHeaders({
    'api-key':'QDFJ3GOyHB2GJbPDweg5C7iNmnl615EX22CeihIT'
    })
    return this.http.get<any>(this.getSubscriptionPlanApiUrl,{headers})
  }
  
}