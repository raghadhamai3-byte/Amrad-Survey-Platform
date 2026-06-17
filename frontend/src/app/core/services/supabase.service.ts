import { Injectable } from '@angular/core';
import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { environment } from '../../../environments/environment';

export interface Survey {
  id?: number;
  created_at?: string;
  title: string;
  description: string;
  status: 'active' | 'draft';
}

export interface Question {
  id?: number;
  survey_id: number;
  question_text: string;
  question_type: string;
  is_required: boolean;
}

@Injectable({ providedIn: 'root' })
export class SupabaseService {
  private readonly client: SupabaseClient;

  constructor() {
    this.client = createClient(environment.supabaseUrl, environment.supabaseKey);
  }

  get client$(): SupabaseClient {
    return this.client;
  }

  async getSurveys(): Promise<Survey[]> {
    const { data, error } = await this.client
      .from('surveys')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw error;
    return data ?? [];
  }

  async createSurvey(surveyData: Omit<Survey, 'id' | 'created_at'>): Promise<Survey> {
    const { data, error } = await this.client
      .from('surveys')
      .insert(surveyData)
      .select()
      .single();

    if (error) throw error;
    return data;
  }

  async addQuestions(questions: Omit<Question, 'id'>[]): Promise<void> {
    const { error } = await this.client
      .from('questions')
      .insert(questions);

    if (error) throw error;
  }
}
