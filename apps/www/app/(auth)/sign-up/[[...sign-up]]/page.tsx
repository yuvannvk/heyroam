import { Suspense } from "react";
import { Signup } from "../../../../components/auth/signup";

export default function SignUpPage() {
  return (
    <Suspense fallback={null}>
      <Signup />
    </Suspense>
  );
}
