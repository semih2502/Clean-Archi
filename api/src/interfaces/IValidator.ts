export interface IValidator<Output> {
  /** Renvoie les données validées, ou lève une ValidationError. */
  validate(input: unknown): Output;
}
