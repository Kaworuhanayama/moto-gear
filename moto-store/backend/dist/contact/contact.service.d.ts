import { CreateContactDto } from './dto/create-contact.dto';
export declare class ContactService {
    private readonly logger;
    submit(createContactDto: CreateContactDto): {
        success: boolean;
        message: string;
        data: CreateContactDto;
    };
}
