import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import { User } from '../models/user.entity';
import { UserService } from '../services/user.service';

@Controller('users')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Get()
  findAll() {
    return this.userService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.userService.findOne(id);
  }

  @Post()
  create(@Body() user: Partial<User>) {
    return this.userService.create(user);
  }

  @Post('auth/login')
  async login(@Body() loginData: { email: string; password: string }) {
    // Simple authentication for demo
    const user = await this.userService.findByEmail(loginData.email);
    
    if (!user) {
      return { error: 'Invalid credentials' };
    }

    // For demo, accept 'password' as universal password
    if (loginData.password !== 'password') {
      return { error: 'Invalid credentials' };
    }

    return user;
  }

  @Post('auth/register')
  async register(@Body() registerData: { name: string; email: string; password: string; role: string; phone?: string }) {
    // Check if user exists
    const existingUser = await this.userService.findByEmail(registerData.email);
    if (existingUser) {
      return { error: 'User already exists' };
    }

    // Create new user (without password storage for demo)
    const newUser = {
      name: registerData.name,
      email: registerData.email,
      role: registerData.role as 'broker' | 'buyer' | 'developer',
      phone: registerData.phone,
    };

    return this.userService.create(newUser);
  }
}
