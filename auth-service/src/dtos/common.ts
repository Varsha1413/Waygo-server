export class CommonRes<T = any> {
  data!: T;
  message!: string;
  statusCode!: number;
}
