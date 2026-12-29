import { Transform } from "class-transformer";
import {
  IsEmail,
  IsNotEmpty,
  IsString,
  Length,
  Matches,
  MaxLength,
  MinLength,
} from "class-validator";
import { IsEqualTo } from "../../../_schemas/is-equal-to";
import { normalizeEmail, trimString } from "../../../_schemas/transforms";

export class RegisterSchema {
  @Transform(trimString)
  @IsString()
  @IsNotEmpty({ message: "Full name is required" })
  @Length(2, 60, { message: "Full name must be between 2 and 60 characters" })
  fullName!: string;

  @Transform(normalizeEmail)
  @IsEmail({}, { message: "Enter a valid email address" })
  email!: string;

  @IsString()
  @MinLength(8, { message: "Use at least 8 characters" })
  @MaxLength(72, { message: "Password must be at most 72 characters" })
  @Matches(/[0-9]/, { message: "Add a number" })
  @Matches(/[A-Z]/, { message: "Add an uppercase letter" })
  @Matches(/[^A-Za-z0-9]/, { message: "Add a symbol" })
  password!: string;

  @IsString()
  @IsEqualTo("password", { message: "Passwords do not match" })
  confirmPassword!: string;
}
