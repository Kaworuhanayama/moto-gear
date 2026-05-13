import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ProductsModule } from './products/products.module';
import { ContactModule } from './contact/contact.module';

@Module({
  imports: [ProductsModule, ContactModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
