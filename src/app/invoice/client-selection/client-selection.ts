import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatListModule } from '@angular/material/list';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { FormsModule } from '@angular/forms';
import { Client, Invoice } from '../invoice';

@Component({
  selector: 'app-client-selection',
  standalone: true,
  imports: [CommonModule, MatListModule, MatInputModule, MatFormFieldModule, FormsModule],
  templateUrl: './client-selection.html',
  styleUrl: './client-selection.css',
})
export class ClientSelection {
  invoice = inject(Invoice);

  //This is what the user types in the search box
  searchTerm = '';

  //Mock client data
  allClients: Client[] = [
    {
      id: 1,
      name: 'Acme Corporation',
      email: 'accounts@acme.co.za',
      address: '12 Industrial Rd, Johannesburg',
    },
    {
      id: 2,
      name: 'Bright Ideas Ltd',
      email: 'info@brightideas.co.za',
      address: '5 Sunflower Ave, Pretoria',
    },
    {
      id: 3,
      name: 'Cape Traders',
      email: 'orders@capetraders.co.za',
      address: '88 Harbour St, Cape Town',
    },
    {
      id: 4,
      name: 'Delta Supplies',
      email: 'delta@supplies.co.za',
      address: '3 Commerce Park, Durban',
    },
    {
      id: 5,
      name: 'Eagle Enterprises',
      email: 'eagle@enterprise.co.za',
      address: '77 Highveld Blvd, Centurion',
    },
    {
      id: 6,
      name: 'Fourie & Associates',
      email: 'admin@fourie.co.za',
      address: '21 Main Rd, Stellenbosch',
    },
  ];

  //This getter automatically filters the list as the user types.
  get filteredClients(): Client[] {
    if (!this.searchTerm.trim()) return this.allClients;
    return this.allClients.filter((client) =>
      client.name.toLocaleLowerCase().includes(this.searchTerm.toLowerCase()),
    );
  }

  //Called when the user clicks a client in the list
  selectClient(client: Client) {
    this.invoice.setClient(client);
  }

  //Helper to check if a client is currently selected
  isSelected(client: Client): boolean {
    return this.invoice.invoiceData.client?.id === client.id;
  }
}
