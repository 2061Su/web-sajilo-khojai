import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type UserDocument = HydratedDocument<User>;
export type UserRole = 'customer' | 'restaurant_owner' | 'admin';

@Schema({ timestamps: true })
export class User {
  @Prop({ required: true, trim: true })
  name: string;

  @Prop({ required: true, unique: true, lowercase: true, trim: true })
  email: string;

  @Prop({ required: true, unique: true, lowercase: true, trim: true })
  username: string;

  @Prop({ required: true })
  password: string;

  @Prop({ trim: true })
  phoneNumber?: string;

  @Prop({ default: 'default-profile.png' })
  profilePicture: string;

  @Prop({
    type: String,
    enum: ['customer', 'restaurant_owner', 'admin'],
    default: 'customer',
  })
  role: UserRole;
}

export const UserSchema = SchemaFactory.createForClass(User);