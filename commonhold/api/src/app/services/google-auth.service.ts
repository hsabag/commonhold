import { Injectable, Logger } from '@nestjs/common';
import { OAuth2Client } from 'google-auth-library';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from '../models/user.entity';
import { UserRole, RoleType } from '../models/user-role.entity';

interface GoogleProfile {
  sub: string;
  email: string;
  name: string;
  picture?: string;
  email_verified: boolean;
}

@Injectable()
export class GoogleAuthService {
  private readonly logger = new Logger(GoogleAuthService.name);
  private googleClient: OAuth2Client;

  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    @InjectRepository(UserRole)
    private readonly userRoleRepository: Repository<UserRole>,
  ) {
    if (!process.env.GOOGLE_CLIENT_ID) {
      throw new Error('GOOGLE_CLIENT_ID environment variable is required for Google OAuth');
    }
    
    this.googleClient = new OAuth2Client(
      process.env.GOOGLE_CLIENT_ID,
      process.env.GOOGLE_CLIENT_SECRET
    );
  }

  async verifyGoogleToken(credential: string): Promise<GoogleProfile> {
    try {
      const ticket = await this.googleClient.verifyIdToken({
        idToken: credential,
        audience: process.env.GOOGLE_CLIENT_ID,
      });

      const payload = ticket.getPayload();
      if (!payload) {
        throw new Error('Invalid Google token payload');
      }

      return {
        sub: payload.sub,
        email: payload.email || '',
        name: payload.name || '',
        picture: payload.picture,
        email_verified: payload.email_verified || false,
      };
    } catch (error) {
      throw new Error(`Failed to verify Google token: ${error.message}`);
    }
  }

  async findOrCreateUser(googleProfile: GoogleProfile, role?: RoleType): Promise<User> {
    this.logger.log('Finding or creating user for Google authentication', {
      email: googleProfile.email,
      name: googleProfile.name,
      requestedRole: role,
      emailVerified: googleProfile.email_verified
    });

    // Try to find existing user by email with their roles
    let user = await this.userRepository.findOne({
      where: { email: googleProfile.email },
      relations: ['userRoles']
    });

    if (user) {
      const currentRoles = user.userRoles.map(ur => ur.role);
      const primaryRole = user.userRoles.find(ur => ur.isPrimary)?.role;

      this.logger.log('Found existing user, updating profile', {
        userId: user.id,
        currentRoles: currentRoles,
        primaryRole: primaryRole,
        currentName: user.name,
        updatingName: googleProfile.name,
        requestedRole: role
      });
      
      // Update user info from Google profile
      user.name = googleProfile.name;
      await this.userRepository.save(user);
      
      // Add the requested role if it's not already assigned
      if (role && !currentRoles.includes(role)) {
        const newUserRole = this.userRoleRepository.create({
          userId: user.id,
          role: role,
          isPrimary: false, // Don't make it primary, keep existing primary
          user: user
        });
        
        await this.userRoleRepository.save(newUserRole);
        
        this.logger.log('Added new role to existing user', {
          userId: user.id,
          newRole: role,
          updatedRoles: [...currentRoles, role]
        });
        
        // Reload user with updated roles
        user = await this.userRepository.findOne({
          where: { id: user.id },
          relations: ['userRoles']
        });
      }
      
      this.logger.log('Successfully updated existing user profile');
      return user;
    }

    const assignedRole = role || 'buyer';
    this.logger.log('Creating new user from Google profile', {
      email: googleProfile.email,
      assignedRole: assignedRole,
      isDefaultRole: !role
    });

    // Create new user
    user = this.userRepository.create({
      email: googleProfile.email,
      name: googleProfile.name,
      status: 'active',
    });

    const savedUser = await this.userRepository.save(user);
    
    // Create the user's role record
    const userRole = this.userRoleRepository.create({
      userId: savedUser.id,
      role: assignedRole,
      isPrimary: true, // First role is always primary
      user: savedUser
    });
    
    await this.userRoleRepository.save(userRole);
    
    // Reload user with roles
    const userWithRoles = await this.userRepository.findOne({
      where: { id: savedUser.id },
      relations: ['userRoles']
    });
    
    this.logger.log('Successfully created new user from Google authentication', {
      userId: savedUser.id,
      email: savedUser.email,
      roles: [assignedRole],
      primaryRole: assignedRole,
      status: savedUser.status
    });

    return userWithRoles;
  }
}