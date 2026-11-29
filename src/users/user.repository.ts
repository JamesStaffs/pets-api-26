import { UserDto, UnsafeCreateUserDto, UnsafeUserEntity, UpdateUserDto } from './user.types';

export interface UserRepository {
    findById(id: number): UserDto | undefined;

    findByEmailWithPassword(email: string): UnsafeUserEntity | undefined;

    create(data: UnsafeCreateUserDto): UserDto;

    update(id: number, data: UpdateUserDto): void;

    delete(id: number): boolean;
}
