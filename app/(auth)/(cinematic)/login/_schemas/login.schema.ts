import { Transform } from "class-transformer";
import { IsEmail, IsString, MinLength } from "class-validator";
import { normalizeEmail } from "../../../_schemas/transforms";

export class LoginSchema {
  @Transform(normalizeEmail)
  @IsEmail({}, { message: "Enter a valid email address" })
  email!: string;

  @IsString()
  @MinLength(8, { message: "Password must be at least 8 characters" })
  password!: string;
}
