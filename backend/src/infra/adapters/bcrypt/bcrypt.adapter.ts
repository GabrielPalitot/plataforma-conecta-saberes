import { IBcrypt } from './bcrypt.interface';
import * as bcrypt from 'bcrypt';
export class BcryptAdapter extends IBcrypt {
  async hash(data: string, saltOrRounds?: number): Promise<string> {
    const result = await bcrypt.hash(data, saltOrRounds || 10);
    return result;
  }
  async compare(data: string, encrypted: string): Promise<boolean> {
    const result = await bcrypt.compare(data, encrypted);
    return result;
  }
}
