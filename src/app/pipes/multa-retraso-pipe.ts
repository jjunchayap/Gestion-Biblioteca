import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'multaRetraso'
})
export class MultaRetrasoPipe implements PipeTransform {

  transform(multaRetraso: number, diasRetraso: number): string {
    const totalMulta = multaRetraso * diasRetraso;
    return `Total multa por retraso: ${totalMulta} unidades monetarias`;
  }

}
