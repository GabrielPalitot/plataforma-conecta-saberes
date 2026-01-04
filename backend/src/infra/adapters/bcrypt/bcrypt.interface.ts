export abstract class IBcrypt {
  abstract hash(data: string, saltOrRounds?: number): Promise<string>;
  abstract compare(data: string, encrypted: string): Promise<boolean>;
}
