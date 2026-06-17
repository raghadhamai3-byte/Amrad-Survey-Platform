import { Component } from '@angular/core';
import { PanelMenu } from 'primeng/panelmenu';
import { MenuItem } from 'primeng/api';

@Component({
  selector: 'app-sidebar',
  imports: [PanelMenu],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.css',
})
export class Sidebar {
  protected readonly menuItems: MenuItem[] = [
    {
      label: 'الرئيسية',
      icon: 'pi pi-home',
      routerLink: '/',
    },
    {
      label: 'الاستبيانات',
      icon: 'pi pi-file-edit',
      routerLink: '/surveys',
    },
    {
      label: 'الردود',
      icon: 'pi pi-comments',
      routerLink: '/responses',
    },
    {
      label: 'الإحصائيات',
      icon: 'pi pi-chart-bar',
      routerLink: '/statistics',
    },
    {
      label: 'المستخدمون',
      icon: 'pi pi-users',
      routerLink: '/users',
      items: [
        {
          label: 'كل المستخدمين',
          icon: 'pi pi-users',
          routerLink: '/users',
        },
        {
          label: 'الأدوار والصلاحيات',
          icon: 'pi pi-shield',
          routerLink: '/users/roles',
        },
      ],
    },
    {
      label: 'الإعدادات',
      icon: 'pi pi-cog',
      routerLink: '/settings',
    },
  ];
}
