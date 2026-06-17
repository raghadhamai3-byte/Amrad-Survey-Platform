import { Component, output, signal } from '@angular/core';
import { Toolbar } from 'primeng/toolbar';
import { ButtonDirective } from 'primeng/button';
import { Avatar } from 'primeng/avatar';
import { InputText } from 'primeng/inputtext';

@Component({
  selector: 'app-header',
  imports: [Toolbar, ButtonDirective, Avatar, InputText],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  protected readonly notifications = signal(3);

  readonly toggleSidebar = output<void>();

  protected onToggleSidebar() {
    this.toggleSidebar.emit();
  }
}
