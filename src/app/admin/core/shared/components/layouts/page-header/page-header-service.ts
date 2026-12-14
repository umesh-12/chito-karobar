import { HttpClient } from '@angular/common/http';
import { Service, inject } from '@angular/core';

import { environment } from '../../../../../../../environments/environment';
import { headerModel } from './page-header-model';
import { Observable } from 'rxjs';
// import { Endpoint } from './page-header-Urls';
export class Endpoint {
  static notification = '/api/Notification?userId=';
  static readNotification = '/api/Notification/{notificationId}/read';
  static markAllRead = '/api/Notification/mark-all-read?userId=';
  static unread = '/api/Notification/unread-count?userId=';
}

@Service()
export class PageHeaderService {
  private http = inject(HttpClient);

  private baseurl = environment.apiBaseUrl;

  headerModel: headerModel = new headerModel();

  // Fetch notifications for a specific user
  getNotification(userId: number): Observable<any> {
    return this.http.get(
      `${this.baseurl}${Endpoint.notification}${userId}`,
    );
  }

  // Mark a single notification as read on the backend
  markNotificationAsRead(notificationId: number): Observable<any> {
    const url =
      `${this.baseurl}${Endpoint.readNotification}`.replace(
        '{notificationId}',
        notificationId.toString(),
      );
    return this.http.post(url, {});
  }

  // Mark all notifications as read for a specific user
  markAllNotificationsRead(userId: number): Observable<any> {
    return this.http.post(
      `${this.baseurl}${Endpoint.markAllRead}${userId}`,
      {},
    );
  }

  // Get unread notification count for a specific user
  getUnreadNotificationCount(userId: number): Observable<any> {
    return this.http.get(
      `${this.baseurl}${Endpoint.unread}${userId}`,
    );
  }
}
