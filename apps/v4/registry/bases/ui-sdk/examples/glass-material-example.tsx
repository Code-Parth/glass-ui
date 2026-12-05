"use client"

import * as React from "react"

import {
  Example,
  ExampleWrapper,
} from "@/registry/bases/ui-sdk/components/example"
import { Button } from "@/registry/bases/ui-sdk/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/registry/bases/ui-sdk/ui/card"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/registry/bases/ui-sdk/ui/dialog"
import { Field, FieldLabel } from "@/registry/bases/ui-sdk/ui/field"
import { Input } from "@/registry/bases/ui-sdk/ui/input"

const backgrounds = [
  {
    id: "light",
    label: "Solid light",
    className: "bg-neutral-100",
  },
  {
    id: "dark",
    label: "Solid dark",
    className: "bg-neutral-900 text-neutral-50 dark:bg-neutral-950",
  },
  {
    id: "textured",
    label: "Textured",
    className:
      "bg-[radial-gradient(circle_at_20%_20%,oklch(0.85_0.08_210),transparent_45%),radial-gradient(circle_at_80%_0%,oklch(0.9_0.1_40),transparent_40%),linear-gradient(135deg,oklch(0.93_0.03_230),oklch(0.88_0.05_200))]",
  },
  {
    id: "busy",
    label: "High-detail",
    className:
      "bg-[linear-gradient(90deg,oklch(0.75_0.14_250)_0%,oklch(0.8_0.12_160)_35%,oklch(0.85_0.1_50)_70%,oklch(0.78_0.14_320)_100%)]",
  },
] as const

function GlassSurfaceDemo({
  tone,
}: {
  tone: (typeof backgrounds)[number]["id"]
}) {
  return (
    <div className="flex w-full max-w-md flex-col gap-4">
      <div className="flex flex-wrap gap-2">
        <Button>Default</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="outline">Outline</Button>
        <Button variant="ghost">Ghost</Button>
        <Button variant="destructive">Destructive</Button>
        <Button disabled>Disabled</Button>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Glass card</CardTitle>
          <CardDescription>
            Shared frosted tint, blur, bevel shadow and border on {tone}.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-3">
          <Field>
            <FieldLabel htmlFor={`glass-email-${tone}`}>Email</FieldLabel>
            <Input
              id={`glass-email-${tone}`}
              type="email"
              placeholder="name@example.com"
              defaultValue="ada@example.com"
            />
          </Field>
          <Field>
            <FieldLabel htmlFor={`glass-invalid-${tone}`}>Invalid</FieldLabel>
            <Input
              id={`glass-invalid-${tone}`}
              aria-invalid="true"
              defaultValue="bad"
            />
          </Field>
        </CardContent>
        <CardFooter className="gap-2">
          <Dialog>
            <DialogTrigger render={<Button variant="outline" />}>
              Open dialog
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Glass dialog</DialogTitle>
                <DialogDescription>
                  Overlay and content use the same glass tokens with a stronger
                  frost on the panel.
                </DialogDescription>
              </DialogHeader>
              <Field>
                <FieldLabel htmlFor={`glass-dialog-name-${tone}`}>
                  Name
                </FieldLabel>
                <Input
                  id={`glass-dialog-name-${tone}`}
                  defaultValue="Ada Lovelace"
                />
              </Field>
              <DialogFooter>
                <Button variant="outline">Cancel</Button>
                <Button>Save</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
          <Button>Continue</Button>
        </CardFooter>
      </Card>
    </div>
  )
}

export default function GlassMaterialExample() {
  return (
    <ExampleWrapper className="lg:grid-cols-1 2xl:grid-cols-1">
      {backgrounds.map((background) => (
        <Example
          key={background.id}
          title={background.label}
          className={background.className}
          data-glass-backdrop={background.id}
        >
          <GlassSurfaceDemo tone={background.id} />
        </Example>
      ))}
      <Example title="Interaction states">
        <div className="flex flex-col gap-4">
          <div className="flex flex-wrap gap-2">
            <Button data-state="default">Default</Button>
            <Button className="hover:bg-[color-mix(in_oklch,var(--primary)_90%,transparent)]">
              Hover target
            </Button>
            <Button autoFocus>Focus-visible</Button>
            <Button disabled>Disabled</Button>
            <Button aria-invalid="true">Invalid</Button>
            <Button variant="secondary" aria-expanded="true">
              Expanded
            </Button>
          </div>
          <Input placeholder="Focus this input" />
          <Input disabled placeholder="Disabled input" />
          <Input aria-invalid="true" defaultValue="Invalid input" />
        </div>
      </Example>
    </ExampleWrapper>
  )
}
