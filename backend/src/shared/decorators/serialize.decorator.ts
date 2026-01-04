import { SetMetadata } from '@nestjs/common';

export const SERIALIZE_CLASS_KEY = 'serialize_class_key';

export const Serialize = (dto: any) => SetMetadata(SERIALIZE_CLASS_KEY, dto);
