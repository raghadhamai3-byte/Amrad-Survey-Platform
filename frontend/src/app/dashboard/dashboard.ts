import { Component, OnInit, inject } from '@angular/core';
import { DatePipe } from '@angular/common';
import { Card } from 'primeng/card';
import { TableModule } from 'primeng/table';
import { Tag } from 'primeng/tag';
import { ButtonDirective } from 'primeng/button';
import { RouterLink } from '@angular/router';
import { SupabaseService, Survey } from '../core/services/supabase.service';

interface StatCard {
  icon: string;
  iconBg: string;
  value: string;
  label: string;
  trend: string;
  trendUp: boolean;
}

interface RecentlyViewed {
  id: number;
  name: string;
  responses: number;
}

@Component({
  selector: 'app-dashboard',
  imports: [Card, TableModule, Tag, ButtonDirective, RouterLink, DatePipe],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard implements OnInit {
  private readonly supabase = inject(SupabaseService);

  protected readonly stats: StatCard[] = [
    {
      icon: 'pi pi-file-edit',
      iconBg: 'rgba(67, 56, 202, 0.1)',
      value: '124',
      label: 'إجمالي الاستبيانات',
      trend: '+12 هذا الشهر',
      trendUp: true,
    },
    {
      icon: 'pi pi-inbox',
      iconBg: 'rgba(20, 184, 166, 0.1)',
      value: '3,420',
      label: 'الردود الجديدة',
      trend: '+8% عن الأسبوع الماضي',
      trendUp: true,
    },
    {
      icon: 'pi pi-play-circle',
      iconBg: 'rgba(251, 191, 36, 0.1)',
      value: '38',
      label: 'الاستبيانات النشطة',
      trend: '5 منها تنتهي اليوم',
      trendUp: false,
    },
    {
      icon: 'pi pi-chart-line',
      iconBg: 'rgba(239, 68, 68, 0.1)',
      value: '87%',
      label: 'معدل الإكمال',
      trend: '+5% عن الشهر الماضي',
      trendUp: true,
    },
  ];

  protected readonly recentSurveys: RecentlyViewed[] = [
    { id: 1, name: 'رضا العملاء عن الخدمة', responses: 234 },
    { id: 2, name: 'تقييم الدورة التدريبية', responses: 120 },
    { id: 3, name: 'استبيان الموظفين السنوي', responses: 56 },
  ];

  protected surveys: Survey[] = [];

  async ngOnInit(): Promise<void> {
    try {
      this.surveys = await this.supabase.getSurveys();
    } catch (err) {
      console.error('فشل تحميل الاستبيانات', err);
    }
  }

  protected getStatusLabel(status: string): string {
    switch (status) {
      case 'active': return 'نشط';
      case 'draft': return 'مسودة';
      default: return status;
    }
  }

  protected getStatusSeverity(status: string): 'success' | 'warn' | 'secondary' {
    switch (status) {
      case 'active': return 'success';
      case 'draft': return 'warn';
      default: return 'secondary';
    }
  }
}
