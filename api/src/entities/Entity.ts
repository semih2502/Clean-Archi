export abstract class Entity<Props extends object> {
  constructor(props: Props) {
    Object.assign(this, props);
  }
}
