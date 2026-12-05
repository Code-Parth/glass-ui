import { SignupForm } from "@/registry/bases/radix/blocks/signup-04/components/signup-form"

export default function SignupPage() {
  return (
    <div className="flex min-h-svh flex-col items-center justify-center bg-glass-tint-subtle supports-backdrop-filter:backdrop-blur-glass contrast-more:bg-muted contrast-more:backdrop-blur-none reduced-transparency:bg-muted reduced-transparency:backdrop-blur-none p-6 md:p-10">
      <div className="w-full max-w-sm md:max-w-4xl">
        <SignupForm />
      </div>
    </div>
  )
}
