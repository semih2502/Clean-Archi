import type { ZodType } from "zod";
import type { IValidator } from "../../interfaces";
import { ValidationError } from "../../use-cases";

export class ZodValidator<Output> implements IValidator<Output> {
  constructor(protected schema: ZodType<Output>) {}

  validate(input: unknown): Output {
    const result = this.schema.safeParse(input);
    if (!result.success) {
      throw new ValidationError(
        result.error.issues.map(({ path, message }) => ({ field: path.join("."), message })),
      );
    }
    return result.data;
  }
}
