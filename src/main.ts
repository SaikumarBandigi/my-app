import { bootstrapApplication } from '@angular/platform-browser';
import { importProvidersFrom } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AppComponent } from './app/app.component';
import { CommonModule } from '@angular/common';

bootstrapApplication(AppComponent, { providers: [importProvidersFrom(FormsModule, CommonModule)] }).catch(err => console.error(err));
