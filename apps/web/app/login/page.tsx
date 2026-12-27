import Link from "next/link";
import { brand } from "@atrium/design-tokens";
export default function Entry() {
  return (
    <main id="main" className="entry">
      <Link href="/" className="wordmark">
        {brand.productName}
      </Link>
      <p className="eyebrow">FOUNDATION PREVIEW</p>
      <h1>Welcome back</h1>
      <p>
        Account creation and secure sign-in will be available in the next
        milestone. No account information is collected in this preview.
      </p>
      <Link href="/" className="button">
        Explore our spaces
      </Link>
    </main>
  );
}
