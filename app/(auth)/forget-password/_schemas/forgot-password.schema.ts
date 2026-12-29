import { Transform } from "class-transformer";
import { IsEmail } from "class-validator";
import { normalizeEmail } from "../../_schemas/transforms";

export class ForgotPasswordSchema {
  @Transform(normalizeEmail)
  @IsEmail({}, { message: "Enter a valid email address" })
  email!: string;
}
