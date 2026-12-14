

import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Router } from '@angular/router';


import { Endpoint } from './adminloginUrl';
import { changePswModel, registerModel } from './adminlogin.model';
import { environment } from '../../../../../../environments/environment';

@Service()
export class AdminloginService {
  baseurl = environment.apiBaseUrl;

  changePswModel: changePswModel = new changePswModel();
  registerModel: registerModel = new registerModel();



  private http = inject(HttpClient)
  private router = inject(Router)



  loginUser(finalData: { username: string; password: string }) {
    return this.http.post(
      `${this.baseurl}${Endpoint.adminLogin}`,
      finalData,
    );
  }

  forgotPassword(email: string) {
    return this.http.post(
      `${this.baseurl}${Endpoint.forgotPassword}?email=${email}`,
      {},
      { responseType: 'text' },
    );
  }

  changePassword(data: any) {
    const params = new HttpParams()
      .set('email', data.email)
      .set('otp', data.otp)
      .set('newPassword', data.newPassword);

    return this.http.post(
      `${this.baseurl}/api/Auth/reset-password`,
      {},
      { params, responseType: 'text' }, // 👈 important if backend returns plain text
    );
  }



  postRegister(data: any) {
    return this.http.post(`${this.baseurl}${Endpoint.register}`, data);
  }

  getuserbyId(id: number) {
    return this.http.get(`${this.baseurl}${Endpoint.getuserbyId}${id}`);
  }

  testAPI() {
    return this.http.get(`${this.baseurl}${Endpoint.testAPI}`);
  }

}
