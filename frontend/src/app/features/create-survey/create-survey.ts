import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Card } from 'primeng/card';
import { InputText } from 'primeng/inputtext';
import { Textarea } from 'primeng/textarea';
import { ButtonDirective } from 'primeng/button';
import { Toast } from 'primeng/toast';
import { MessageService } from 'primeng/api';
import { SupabaseService } from '../../core/services/supabase.service';

@Component({
  selector: 'app-create-survey',
  imports: [FormsModule, Card, InputText, Textarea, ButtonDirective, Toast],
  providers: [MessageService],
  templateUrl: './create-survey.html',
  styleUrl: './create-survey.css',
})
export class CreateSurvey {
  private readonly supabase = inject(SupabaseService);
  private readonly messageService = inject(MessageService);
  private readonly router = inject(Router);

  title = '';
  description = '';
  loading = false;

  async save(): Promise<void> {
    if (!this.title.trim()) return;

    this.loading = true;
    try {
      const survey = await this.supabase.createSurvey({
        title: this.title.trim(),
        description: this.description.trim(),
        status: 'active',
      });
      this.title = '';
      this.description = '';
      this.messageService.add({
        severity: 'success',
        summary: 'تم الحفظ',
        detail: 'تم نشر الاستبيان بنجاح',
        life: 2000,
      });
      setTimeout(() => this.router.navigate(['/survey', survey.id, 'questions']), 1500);
    } catch (err) {
      this.messageService.add({
        severity: 'error',
        summary: 'خطأ',
        detail: 'فشل حفظ الاستبيان، حاول مرة أخرى',
        life: 5000,
      });
    } finally {
      this.loading = false;
    }
  }
}
