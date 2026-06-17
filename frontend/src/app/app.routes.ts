import { Routes } from '@angular/router';
import { Dashboard } from './dashboard/dashboard';
import { CreateSurvey } from './features/create-survey/create-survey';
import { SurveyQuestions } from './features/survey-questions/survey-questions';

export const routes: Routes = [
  { path: '', component: Dashboard },
  { path: 'create', component: CreateSurvey },
  { path: 'survey/:id/questions', component: SurveyQuestions },
];
