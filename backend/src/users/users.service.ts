import { ConflictException, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import * as bcrypt from 'bcryptjs';
import { Model } from 'mongoose';
import { CreateUserDto } from './dto/create-user.dto.js';
import { User, UserDocument } from './schemas/user.schema.js';

@Injectable()
export class UsersService {
  constructor(
    @InjectModel(User.name) private readonly userModel: Model<UserDocument>,
  ) {}

  async register(createUserDto: CreateUserDto) {
    const email = createUserDto.email.toLowerCase().trim();
    const username = createUserDto.username.toLowerCase().trim();

    const existing = await this.userModel.findOne({
      $or: [{ email }, { username }],
    });

    if (existing) {
      throw new ConflictException('Email or username is already registered');
    }

    const hashedPassword = await bcrypt.hash(createUserDto.password, 10);

    const createdUser = await this.userModel.create({
      name: createUserDto.name.trim(),
      email,
      username,
      password: hashedPassword,
      phoneNumber: createUserDto.phoneNumber?.trim(),
      role: createUserDto.role ?? 'customer',
    });

    const userObject = createdUser.toObject();
    const { password: _, ...safeUser } = userObject;
    return safeUser;
  }
}