"use client"

import * as React from "react"

import { useConfig } from "@/hooks/use-config"
import { Tabs } from "@/styles/radix-nova/ui/tabs"

export function CodeTabs({ children }: React.ComponentProps<typeof Tabs>) {
  const [config, setConfig] = useConfig()

  const installationType = React.useMemo(() => {
    return config.installationType || "cli"
  }, [config])

  return (
    <Tabs
      value={installationType}
      onValueChange={(value) =>
        setConfig({ ...config, installationType: value as "cli" | "manual" })
      }
      className="relative mt-6 w-full *:data-[slot=tabs-list]:h-auto *:data-[slot=tabs-list]:gap-6 *:data-[slot=tabs-list]:rounded-none *:data-[slot=tabs-list]:border-0 *:data-[slot=tabs-list]:bg-transparent *:data-[slot=tabs-list]:p-0 *:data-[slot=tabs-list]:shadow-none"
    >
      {children}
    </Tabs>
  )
}
