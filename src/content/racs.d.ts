declare module "@repoacademy/spec/dist/validators.cjs" {
  interface Validator {
    (data: unknown): boolean;
    errors?: readonly { instancePath: string }[] | null;
  }

  export const manifest: Validator;
  export const course: Validator;
  export const module: Validator;
  export const lesson: Validator;
  export const trail: Validator;
}

declare module "@repoacademy/spec/dist/catalog-validator.cjs" {
  export function catalog(data: unknown): boolean;
}
