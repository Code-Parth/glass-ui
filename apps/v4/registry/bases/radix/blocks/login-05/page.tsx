import { LoginForm } from "@/registry/bases/radix/blocks/login-05/components/login-form"

export default function LoginPage() {
  return (
    <div className="flex min-h-svh flex-col items-center justify-center gap-6 bg-glass-tint-subtle supports-backdrop-filter:backdrop-blur-glass contrast-more:bg-background contrast-more:backdrop-blur-none reduced-transparency:bg-background reduced-transparency:backdrop-blur-none p-6 md:p-10">
      <div className="w-full max-w-sm">
        <LoginForm />
      </div>
    </div>
  )
}
