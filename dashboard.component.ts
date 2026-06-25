import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent {

  searchText: string = '';

  users = [
    { name: 'Vasu', role: 'Developer' },
    { name: 'Aman', role: 'Designer' },
    { name: 'Rahul', role: 'Tester' }
  ];

  newName: string = '';
  newRole: string = '';

  addUser() {
    if (this.newName && this.newRole) {
      this.users.push({ name: this.newName, role: this.newRole });
      this.newName = '';
      this.newRole = '';
    }
  }

  deleteUser(index: number) {
    this.users.splice(index, 1);
  }

  filteredUsers() {
    return this.users.filter(u =>
      u.name.toLowerCase().includes(this.searchText.toLowerCase())
    );
  }
}