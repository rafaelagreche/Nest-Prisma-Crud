import {
  IsEmail,
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
  MinLength,
  IsNumber, // <-- Adicionamos esse import que faltava para sumir o erro do terminal!
} from 'class-validator';

export class CreatePostDto {
  @IsString({ message: 'O título deve ser um texto' })
  @IsNotEmpty({ message: 'O título não pode ser vazio' }) // <-- Isso aqui vai obrigar o NestJS a barrar o ""
  title: string;

  @IsString({ message: 'O conteúdo deve ser um texto' })
  @IsOptional()
  content?: string;

  @IsOptional()
  published?: boolean;

  @IsNumber({}, { message: 'O authorId deve ser um número válido' })
  @IsNotEmpty({ message: 'O authorId é obrigatório' })
  authorId: number;
}

export class CreateUserDto {
  @IsNotEmpty({ message: 'Email is required' })
  @IsEmail({}, { message: 'Invalid email address' })
  email: string;

  @IsOptional()
  @IsString({ message: 'Name must be a string' })
  @MaxLength(120, { message: 'Name must have at most 120 characters' })
  name?: string;

  @IsNotEmpty({ message: 'Password is required' })
  @MaxLength(255, {message: 'Password must have at most 255 characters'})
  @MinLength(6, {message: 'Password must have at least 6 characters'})
  password: string;
}
