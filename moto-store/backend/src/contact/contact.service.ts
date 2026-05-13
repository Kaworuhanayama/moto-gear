import { Injectable, Logger } from '@nestjs/common';
import { CreateContactDto } from './dto/create-contact.dto';

@Injectable()
export class ContactService {
  private readonly logger = new Logger(ContactService.name);

  submit(createContactDto: CreateContactDto) {
    // Aquí en un entorno real se enviaría un correo o se guardaría en DB
    this.logger.log(`Nuevo mensaje recibido de: ${createContactDto.name} (${createContactDto.email})`);
    this.logger.log(`Mensaje: ${createContactDto.message}`);
    
    return {
      success: true,
      message: 'Mensaje recibido correctamente. Nos pondremos en contacto pronto.',
      data: createContactDto
    };
  }
}
