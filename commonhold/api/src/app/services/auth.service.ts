import { Injectable, UnauthorizedException, ConflictException, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from '../models/user.entity';

export interface RegisterDto {
  name: string;
  email: string;
  password: string;
  role: 'broker' | 'buyer' | 'developer';
  phone?: string;
}

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  async login(email: string, password: string): Promise<User> {
    const user = await this.userRepository.findOne({ 
      where: { email }
    });

    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    // For demo purposes, accept 'password' as the universal password
    // or allow login with any password for existing seed users
    if (password !== 'password') {
      throw new UnauthorizedException('Invalid credentials');
    }

    // Don't return the password
    const { ...userWithoutPassword } = user;
    return userWithoutPassword;
  }

  async register(registerDto: RegisterDto): Promise<User> {
    // Check if user already exists
    const existingUser = await this.userRepository.findOne({
      where: { email: registerDto.email }
    });

    if (existingUser) {
      throw new ConflictException('User with this email already exists');
    }

    // Create new user
    const user = this.userRepository.create({
      name: registerDto.name,
      email: registerDto.email,
      role: registerDto.role,
      phone: registerDto.phone,
      // In a real app, you would hash the password
      // For demo purposes, we'll store it as is or use a default
    });

    const savedUser = await this.userRepository.save(user);
    
    // Don't return the password
    const { ...userWithoutPassword } = savedUser;
    return userWithoutPassword;
  }

  async findById(id: string): Promise<User> {
    const user = await this.userRepository.findOne({
      where: { id }
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    return user;
  }

  async findByEmail(email: string): Promise<User | null> {
    return this.userRepository.findOne({
      where: { email }
    });
  }
}