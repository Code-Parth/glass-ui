import { LoginForm } from "@/registry/bases/radix/blocks/login-04/components/login-form"

export default function LoginPage() {
  return (
    <div className="flex min-h-svh flex-col items-center justify-center bg-glass-tint-subtle supports-backdrop-filter:backdrop-blur-glass contrast-more:bg-muted contrast-more:backdrop-blur-none reduced-transparency:bg-muted reduced-transparency:backdrop-blur-none p-6 md:p-10">
      <div className="w-full max-w-sm md:max-w-4xl">
        <LoginForm />
      </div>
    </div>
  )
}
