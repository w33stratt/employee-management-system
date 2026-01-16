import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
    name: 'rupiah'
})
export class RupiahPipe implements PipeTransform {
    transform(value: number | null | undefined): string {
        if (value === null || value === undefined) return '-';
        const formatted = value.toFixed(2)
            .replace('.', ',')
            .replace(/\B(?=(\d{3})+(?!\d))/g, '.');
        return `Rp. ${formatted}`;
    }
}
