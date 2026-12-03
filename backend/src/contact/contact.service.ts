import { Injectable, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class ContactService {
  constructor(private prisma: PrismaService) {}

  async submitMessage(dto: { name: string; email: string; phone?: string; subject?: string; message: string; website?: string }) {
    if (dto.website && dto.website.trim().length > 0) {
      throw new BadRequestException('Invalid submission');
    }
    const name = dto.name?.trim();
    const email = dto.email?.trim();
    const message = dto.message?.trim();
    const phone = dto.phone?.trim();

    if (!name || !email || !message) {
      throw new BadRequestException('Name, email, and message are required');
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      throw new BadRequestException('Please provide a valid email address');
    }
    if (phone) {
      const digits = phone.replace(/[^0-9]/g, '');
      if (digits.length < 10 || digits.length > 15) {
        throw new BadRequestException('Please provide a valid phone number');
      }
    }

    return this.prisma.contactMessage.create({
      data: {
        name,
        email,
        phone: phone || undefined,
        subject: dto.subject?.trim() || undefined,
        message,
      },
    });
  }

  async findAllMessages(onlyUnresolved = false) {
    const where: any = {};
    if (onlyUnresolved) where.isResolved = false;
    return this.prisma.contactMessage.findMany({
      where,
      orderBy: { createdAt: 'desc' },
    });
  }

  async resolveMessage(id: string, internalNotes?: string) {
    return this.prisma.contactMessage.update({
      where: { id },
      data: { isResolved: true, internalNotes },
    });
  }

  async subscribeNewsletter(email: string) {
    if (!email || !email.includes('@')) {
      throw new BadRequestException('Valid email address is required');
    }
    return this.prisma.newsletterSubscriber.upsert({
      where: { email: email.toLowerCase().trim() },
      update: { isActive: true },
      create: { email: email.toLowerCase().trim() },
    });
  }

  async getSubscribers() {
    return this.prisma.newsletterSubscriber.findMany({
      orderBy: { createdAt: 'desc' },
    });
  }
}
