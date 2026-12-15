import { Component, input } from '@angular/core';

import { SortIcon, TableModule } from 'primeng/table';

export interface PrimeTableColumn {
  field: string;
  header: string;
  sortable?: boolean;
}

@Component({
  selector: 'app-prime-table',
  imports: [TableModule, SortIcon],
  templateUrl: './prime-table.html',
  styleUrl: './prime-table.css',
})
export class PrimeTableComponent {
  readonly value = input<object[]>([]);
  readonly columns = input<PrimeTableColumn[]>([]);
  readonly paginator = input(false);
  readonly rows = input(10);
  readonly rowsPerPageOptions = input<number[]>([5, 10, 20]);
  readonly loading = input(false);
  readonly rowHover = input(false);
  readonly stripedRows = input(false);
  readonly showGridlines = input(false);
  readonly tableStyle = input<Record<string, string>>({});
  readonly emptyMessage = input('No records found.');

  cellValue(row: object, field: string): unknown {
    return Reflect.get(row, field);
  }
}
