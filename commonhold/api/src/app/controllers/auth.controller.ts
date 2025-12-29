import { Controller, Post, Body, Get, Param, BadRequestException, UnauthorizedException } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { AuthService } from '../services/auth.service';
import { GoogleAuthService } from '../services/google-auth.service';
import { User, UserRole } from '../models/user.entity';

export interface LoginDto {
  email: string;
  password: string;
}

export interface RegisterDto {
  name: string;
  email: string;
  password: string;
  role: 'broker' | 'buyer' | 'developer';
  phone?: string;
}

export interface GoogleLoginDto {
  credential: string;
  role?: UserRole;
}

@ApiTags('auth')
@Controller('auth')
export class AuthController {
  constructor(
    private readonly authService: AuthService,
    private readonly googleAuthService: GoogleAuthService
  ) {}


  @Post('login')
  @ApiOperation({ summary: 'Login user' })
  @ApiResponse({ status: 200, description: 'Login successful' })
  @ApiResponse({ status: 401, description: 'Invalid credentials' })
  async login(@Body() loginDto: LoginDto): Promise<User> {
    return this.authService.login(loginDto.email, loginDto.password);
  }

  @Post('register')
  @ApiOperation({ summary: 'Register new user' })
  @ApiResponse({ status: 201, description: 'User registered successfully' })
  @ApiResponse({ status: 400, description: 'Registration failed' })
  async register(@Body() loginDto: RegisterDto): Promise<User> {
    return this.authService.register(loginDto);
  }

  @Post('google')
  @ApiOperation({ summary: 'Login with Google OAuth' })
  @ApiResponse({ status: 200, description: 'Google login successful' })
  @ApiResponse({ status: 401, description: 'Invalid Google token' })
  @ApiResponse({ status: 400, description: 'Missing credential' })
  async googleLogin(@Body() googleLoginDto: GoogleLoginDto): Promise<User> {
    console.log('🔍 Google login request received - Full body:', JSON.stringify(googleLoginDto, null, 2));
    console.log('🔍 Request body type:', typeof googleLoginDto);
    console.log('🔍 Credential present:', !!googleLoginDto?.credential);
    console.log('🔍 Credential length:', googleLoginDto?.credential?.length);
    console.log('🔍 Role:', googleLoginDto?.role);
    
    if (!googleLoginDto || !googleLoginDto.credential) {
      console.error('❌ Missing Google credential - Body received:', googleLoginDto);
      throw new BadRequestException('Missing Google credential in request body');
    }

    try {
      const googleProfile = await this.googleAuthService.verifyGoogleToken(googleLoginDto.credential);
      return this.googleAuthService.findOrCreateUser(googleProfile, googleLoginDto.role);
    } catch (error) {
      console.error('Google login error:', error);
      throw new UnauthorizedException(`Google login failed: ${error.message}`);
    }
  }

  @Get('user/:id')
  @ApiOperation({ summary: 'Get user by ID' })
  @ApiResponse({ status: 200, description: 'User retrieved successfully' })
  @ApiResponse({ status: 404, description: 'User not found' })
  async getUser(@Param('id') id: string): Promise<User> {
    return this.authService.findById(id);
  }

  // @Get('user/:id')
  // @ApiOperation({ summary: 'Get user by ID' })
  // @ApiResponse({ status: 200, description: 'User retrieved successfully' })
  // @ApiResponse({ status: 404, description: 'User not found' })
  // async getUser(@Param('id') id: string): Promise<User> {
  //   return this.authService.findById(id);
  // }
}