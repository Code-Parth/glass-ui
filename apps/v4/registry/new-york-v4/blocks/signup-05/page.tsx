import { SignupForm } from "@/registry/new-york-v4/blocks/signup-05/components/signup-form"

export default function SignupPage() {
  return (
    <div className="flex min-h-svh flex-col items-center justify-center gap-6 bg-glass-tint-subtle supports-backdrop-filter:backdrop-blur-glass contrast-more:bg-background contrast-more:backdrop-blur-none reduced-transparency:bg-background reduced-transparency:backdrop-blur-none p-6 md:p-10">
      <div className="w-full max-w-sm">
        <SignupForm />
      </div>
    </div>
  )
}
