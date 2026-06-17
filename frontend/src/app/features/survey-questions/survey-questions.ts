import { Component, OnInit, inject } from '@angular/core';
import { FormArray, FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Card } from 'primeng/card';
import { InputText } from 'primeng/inputtext';
import { Select } from 'primeng/select';
import { Checkbox } from 'primeng/checkbox';
import { ButtonDirective } from 'primeng/button';
import { Toast } from 'primeng/toast';
import { MessageService } from 'primeng/api';
import { SupabaseService } from '../../core/services/supabase.service';

@Component({
  selector: 'app-survey-questions',
  imports: [ReactiveFormsModule, Card, InputText, Select, Checkbox, ButtonDirective, Toast],
  providers: [MessageService],
  templateUrl: './survey-questions.html',
  styleUrl: './survey-questions.css',
})
export class SurveyQuestions implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly supabase = inject(SupabaseService);
  private readonly messageService = inject(MessageService);

  protected readonly questionTypes = [
    { label: 'إجابة قصيرة', value: 'short-answer' },
    { label: 'فقرة', value: 'paragraph' },
    { label: 'خيارات متعددة', value: 'multiple-choice' },
    { label: 'تقييم', value: 'rating' },
  ];

  surveyId = 0;
  loading = false;

  form = this.fb.group({
    questions: this.fb.array<ReturnType<typeof this.createQuestionGroup>>([]),
  });

  get questions(): FormArray {
    return this.form.get('questions') as FormArray;
  }

  ngOnInit(): void {
    const id = this.route.snapshot.params['id'];
    this.surveyId = Number(id);
    if (!this.surveyId) {
      this.router.navigate(['/']);
    }
  }

  private createQuestionGroup() {
    return this.fb.group({
      question_text: ['', Validators.required],
      question_type: ['short-answer', Validators.required],
      is_required: [false],
    });
  }

  protected addQuestion(): void {
    this.questions.push(this.createQuestionGroup());
  }

  protected removeQuestion(index: number): void {
    this.questions.removeAt(index);
  }

  protected async save(): Promise<void> {
    if (this.questions.length === 0) return;

    this.loading = true;
    try {
      await this.supabase.addQuestions(
        (this.questions.value as { question_text: string; question_type: string; is_required: boolean }[]).map((q) => ({
          survey_id: this.surveyId,
          question_text: q.question_text!,
          question_type: q.question_type!,
          is_required: q.is_required ?? false,
        }))
      );
      this.messageService.add({
        severity: 'success',
        summary: 'تم الحفظ',
        detail: 'تم حفظ الأسئلة بنجاح',
        life: 3000,
      });
    } catch (err) {
      console.error('فشل حفظ الأسئلة', err);
      this.messageService.add({
        severity: 'error',
        summary: 'خطأ',
        detail: 'فشل حفظ الأسئلة',
        life: 5000,
      });
    } finally {
      this.loading = false;
    }
  }
}
