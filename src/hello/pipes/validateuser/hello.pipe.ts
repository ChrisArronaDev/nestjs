import {
  ArgumentMetadata,
  HttpException,
  HttpStatus,
  Injectable,
  PipeTransform,
} from '@nestjs/common';
@Injectable()
export class HelloPipe implements PipeTransform {
  transform(value: any, metadata: ArgumentMetadata) {
    console.log('Value recibido en el Pipe:', value);

    // 1. Validar que value existe y tiene la propiedad age
    if (!value || value.age === undefined || value.age === null) {
      throw new HttpException('Age is required', HttpStatus.BAD_REQUEST);
    }

    // 2. Intentar la conversión
    const ageNumber = parseInt(value.age.toString(), 10);

    // 3. Validar si es un número real y positivo
    if (isNaN(ageNumber) || ageNumber <= 0) {
      throw new HttpException(
        'Age must be a positive number',
        HttpStatus.BAD_REQUEST,
      );
    }

    // 4. Retornar el objeto transformado
    return { ...value, age: ageNumber };
  }
}
