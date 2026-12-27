export const brand: Readonly<{
  productName: string;
  tagline: string;
  provisional: boolean;
  publicDomain: string | null;
  contactEmail: string | null;
  brandAssets: Readonly<{logo: string | null; icon: string | null}>;
}>;
export const colors: Readonly<
  Record<
    "navy" | "violet" | "cloud" | "rose" | "teal" | "gold" | "blue" | "slate",
    string
  >
>;
export const spaces: ReadonlyArray<{
  id: string;
  name: string;
  description: string;
  color: string;
  enabled: boolean;
}>;

export const spacing: Readonly<Record<'xs'|'sm'|'md'|'lg'|'xl'|'xxl', number>>;
export const radii: Readonly<{control: number; card: number}>;
export const typography: Readonly<{body: number; label: number; title: number}>;
